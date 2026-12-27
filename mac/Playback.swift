import Foundation

struct Pose: Equatable, Decodable {
    let sheet: Int
    let row: Int
    let column: Int
    let milliseconds: Int

    init(from decoder: Decoder) throws {
        var parts = try decoder.unkeyedContainer()
        sheet = try parts.decode(Int.self)
        row = try parts.decode(Int.self)
        column = try parts.decode(Int.self)
        milliseconds = try parts.decode(Int.self)
        guard parts.isAtEnd, min(sheet, row, column) >= 0, milliseconds > 0 else {
            throw CompanionError.invalidClip
        }
    }
}

enum CompanionError: Error {
    case invalidClip
    case missingImage(String)
}

struct Catalog: Decodable {
    struct Clip: Decodable {
        let title: String
        let note: String
        let pet: Bool
        let poster: Int
        let frames: [Pose]
    }
    struct Group: Decodable {
        let title: String
        let items: [String]
    }

    let files: [String]
    let scales: [Int]
    let hd: [String: [Int]]
    let groups: [Group]
    let freeTime: [String]
    let order: [String]
    let clips: [String: Clip]

    static func read(at folder: URL) throws -> Catalog {
        let data = try Data(contentsOf: folder.appendingPathComponent("motions.json"))
        let book = try JSONDecoder().decode(Catalog.self, from: data)
        let required = ["idle","left","right","look","greeting","pat","review","drum","refill",
                        "gulp","tummy","share","hide","night","pearl","crab","rice","spin"]
        guard book.scales.count == book.files.count,
              book.scales.allSatisfy({ $0 == 1 || $0 == 2 }),
              book.hd.values.allSatisfy({ $0.count == 3 && book.files.indices.contains($0[0]) && $0[1] >= 0 && $0[2] > 0 }),
              book.order.count == book.clips.count, Set(book.order) == Set(book.clips.keys),
              book.clips["look"]?.frames.count == 16, book.freeTime.count > 1,
              (required + book.freeTime + book.groups.flatMap({ $0.items })).allSatisfy({ book.clips[$0] != nil }),
              book.clips.values.allSatisfy({ $0.frames.indices.contains($0.poster) }),
              Playback.cues.allSatisfy({ (book.clips[$0.key]?.frames.count ?? 0) > $0.value.index }) else {
            throw CompanionError.invalidClip
        }
        return book
    }
}

// The UI owns a single non-repeating timer. A user action invalidates its
// pending callback. A pause, menu or drag never adds a second playback loop.
final class Playback {
    let book: Catalog
    private(set) var name = "idle"
    private(set) var index = 0
    private(set) var sequence = [String]()
    private(set) var continuous = false
    private(set) var looking: Int?
    private var takingBack = false
    private var quietCycles = 0
    private var lastIdle = ""
    var playOnIdle: Bool
    var reducedMotion: Bool
    var paused: Bool

    init(_ catalog: Catalog, reduced: Bool = false) {
        book = catalog
        reducedMotion = reduced
        playOnIdle = !reduced
        paused = reduced
    }

    var clip: Catalog.Clip { book.clips[name]! }

    var pose: Pose {
        if let direction = looking { return book.clips["look"]!.frames[direction] }
        return clip.frames[index]
    }

    static let cues: [String: (index: Int, label: String)] = [
        "drum": (5, "给她添饭"), "refill": (5, "开吃！"), "night": (3, "轻轻叫醒她"),
        "pearl": (3, "收下珍珠"), "crab": (3, "一起比耶"), "hide": (3, "戳戳尾巴"),
        "share": (3, "接过饭团")
    ]

    var cue: String? {
        guard sequence.isEmpty, !takingBack, let item = Self.cues[name],
              index == item.index || (name == "night" && index == 4) else { return nil }
        return item.label
    }

    var delay: Int? {
        if paused { return nil }
        if looking != nil { return 1500 }
        if name == "idle" && index == 0 { return Int.random(in: 1900...3700) }
        if takingBack { return 240 }
        if cue != nil {
            if name == "night" { return index == 4 && reducedMotion ? nil : 1580 }
            return name == "share" ? 5500 : 4200
        }
        return pose.milliseconds
    }

    private func reset(_ id: String) {
        name = id
        index = 0
        takingBack = false
        looking = nil
    }

    func choose(_ id: String, keepEating: Bool = false) {
        guard book.clips[id] != nil else { return }
        reset(id)
        quietCycles = 0
        sequence.removeAll()
        continuous = id == "gulp" && keepEating
        paused = false
    }

    func start(_ ids: [String]) {
        guard let first = ids.first, ids.allSatisfy({ book.clips[$0] != nil }) else { return }
        choose(first)
        sequence = ids
    }

    func rest() {
        choose("idle")
        paused = reducedMotion && !playOnIdle
    }

    func stopLooking() { looking = nil }

    func look(x: CGFloat, y: CGFloat) {
        guard !paused, !reducedMotion, name == "idle" else { return }
        guard hypot(x, y) >= 0.1 else { stopLooking(); return }
        let angle = atan2(x, -y) * 8 / .pi
        let direction = angle < 0 ? angle + 16 : angle
        quietCycles = 0
        if let current = looking {
            let change = abs(direction - CGFloat(current))
            if min(change, 16 - change) < 0.65 { return }
        }
        looking = Int(direction.rounded()) % 16
    }

    func pauseOrResume() {
        paused.toggle()
        stopLooking()
    }

    func tap(tail: Bool = false) {
        if paused { pauseOrResume(); return }
        if !sequence.isEmpty { nextPart(); return }
        if continuous { rest(); return }
        if cue != nil {
            switch name {
            case "drum": start(["refill", "gulp", "tummy"])
            case "refill": start(["gulp", "tummy"])
            case "night": index = 5
            default: index += 1
            }
        } else if let item = Self.cues[name], !takingBack, index < item.index {
            index = item.index
        } else {
            choose(tail ? "review" : "pat")
        }
    }

    private func nextPart() {
        if !sequence.isEmpty { sequence.removeFirst() }
        if let next = sequence.first { reset(next) }
        else { rest() }
    }

    func advance() {
        guard !paused else { return }
        if looking != nil { stopLooking(); index = 0; return }
        if sequence.isEmpty {
            if name == "night" && index == 4 { index = 3; return }
            if name == "share" && (takingBack || index == 3) {
                if index == 0 { rest(); return }
                takingBack = true
                index -= 1
                return
            }
        }
        if index + 1 < clip.frames.count { index += 1; return }
        if continuous { index = 0; return }
        if name == "idle" {
            index = 0
            if playOnIdle {
                quietCycles += 1
                if quietCycles >= 4,
                   let id = book.freeTime.filter({ $0 != lastIdle }).randomElement() {
                    lastIdle = id
                    choose(id)
                }
            }
        } else {
            nextPart()
        }
    }
}
