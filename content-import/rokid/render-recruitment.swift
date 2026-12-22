// Run from the repository root: swift content-import/rokid/render-recruitment.swift /tmp/recruitment.mp4
import AppKit
import AVFoundation

let width = 1536
let height = 668
let fps: Int32 = 30
let frameCount = 390
let colorSpace = CGColorSpace(name: CGColorSpace.sRGB)!

func color(_ hex: UInt32) -> CGColor {
    CGColor(srgbRed: CGFloat((hex >> 16) & 255) / 255, green: CGFloat((hex >> 8) & 255) / 255,
            blue: CGFloat(hex & 255) / 255, alpha: 1)
}

func ease(_ value: CGFloat) -> CGFloat {
    let t = min(max(value, 0), 1)
    return t * t * (3 - 2 * t)
}

func point(_ x: CGFloat, _ y: CGFloat) -> CGPoint { CGPoint(x: x, y: y) }

func draw(_ ctx: CGContext, time: CGFloat) {
    ctx.scaleBy(x: CGFloat(width) / 1024, y: CGFloat(height) / 446)
    let gradient = CGGradient(colorsSpace: colorSpace, colors: [color(0xf8fafc), color(0xeaf1fc)] as CFArray, locations: nil)!
    ctx.drawLinearGradient(gradient, start: .zero, end: point(1024, 446), options: [.drawsAfterEndLocation])

    // The camera follows the screening question, two branches, then the confirmation.
    let pan = ease((time - 0.45) / 3.55)
    let branches = ease((time - 3.2) / 3.4)
    let overview = ease((time - 7.5) / 3.6)
    let scale = 2.9 - 0.8 * pan - 0.45 * branches - 0.65 * overview
    let targetX = 108 + 180 * pan + 225 * branches - overview
    let targetY = 144 + 67 * ease((time - 3.15) / 2.4) + 12 * overview
    ctx.translateBy(x: 512, y: 223)
    ctx.scaleBy(x: scale, y: scale)
    ctx.translateBy(x: -targetX, y: -targetY)

    ctx.setFillColor(color(0xe5edf7))
    for y in stride(from: 2, to: 446, by: 12) {
        for x in stride(from: 2, to: 1024, by: 12) {
            ctx.fillEllipse(in: CGRect(x: x, y: y, width: 2, height: 2))
        }
    }

    func label(_ value: String, _ x: CGFloat, _ y: CGFloat, size: CGFloat = 10,
               ink: UInt32 = 0x14202b, weight: NSFont.Weight = .medium) {
        (value as NSString).draw(at: point(x, y), withAttributes: [
            .font: NSFont.systemFont(ofSize: size, weight: weight),
            .foregroundColor: NSColor(cgColor: color(ink))!
        ])
    }

    func box(_ x: CGFloat, _ y: CGFloat, _ w: CGFloat, _ h: CGFloat, fill: UInt32, stroke: UInt32) {
        let path = CGPath(roundedRect: CGRect(x: x, y: y, width: w, height: h),
                          cornerWidth: 5, cornerHeight: 5, transform: nil)
        ctx.addPath(path)
        ctx.setFillColor(color(fill))
        ctx.setStrokeColor(color(stroke))
        ctx.setLineWidth(0.6)
        ctx.drawPath(using: .fillStroke)
    }

    func reveal(_ start: CGFloat, _ content: () -> Void) {
        let amount = ease((time - start) / 0.66)
        guard amount > 0 else { return }
        ctx.saveGState()
        ctx.translateBy(x: 0, y: 5 * (1 - amount))
        ctx.setAlpha(amount)
        if amount < 1 {
            ctx.setShadow(offset: .zero, blur: 5 * (1 - amount),
                          color: color(0x6f8aa2).copy(alpha: 0.45 * (1 - amount)))
        }
        ctx.beginTransparencyLayer(auxiliaryInfo: nil)
        content()
        ctx.endTransparencyLayer()
        ctx.restoreGState()
    }

    func line(_ start: CGFloat, _ duration: CGFloat, _ points: [CGPoint]) {
        let segments = zip(points, points.dropFirst()).map { a, b in hypot(b.x - a.x, b.y - a.y) }
        var remaining = segments.reduce(0, +) * ease((time - start) / duration)
        guard remaining > 0 else { return }
        ctx.setStrokeColor(color(0x8f9baa))
        ctx.setLineWidth(0.85)
        ctx.beginPath()
        ctx.move(to: points[0])
        for (index, length) in segments.enumerated() {
            let a = points[index], b = points[index + 1]
            let fraction = min(remaining / length, 1)
            ctx.addLine(to: point(a.x + (b.x - a.x) * fraction, a.y + (b.y - a.y) * fraction))
            remaining -= length
            if remaining <= 0 { break }
        }
        ctx.strokePath()
    }

    line(0.9, 0.55, [point(144, 144), point(194, 144)])
    line(2.15, 0.65, [point(315, 144), point(386, 144)])
    line(3.25, 0.8, [point(250, 167), point(250, 289), point(386, 289)])
    line(4.6, 0.55, [point(564, 165), point(637, 165)])
    line(5.15, 0.55, [point(596, 165), point(596, 206), point(637, 206)])
    line(5.65, 0.55, [point(596, 206), point(596, 246), point(637, 246)])
    line(6.6, 0.65, [point(749, 165), point(831, 165)])
    line(6.85, 0.65, [point(749, 206), point(790, 206), point(790, 165)])
    line(7.05, 0.65, [point(749, 246), point(790, 246), point(790, 206)])
    line(7.3, 0.85, [point(577, 289), point(790, 289), point(790, 246)])

    reveal(0.05) {
        box(49, 118, 95, 50, fill: 0xfcfdfe, stroke: 0xd1d9e3)
        label("Demographic Info", 57, 128, size: 9.1)
        label("Gender, Age, OS", 57, 146, size: 9, ink: 0x667383, weight: .regular)
    }
    reveal(1.37) {
        box(194, 120, 121, 47, fill: 0x032240, stroke: 0x032240)
        label("Have you ever tried or", 202, 131, ink: 0xffffff)
        label("bought AI glasses?", 202, 145, ink: 0xffffff)
    }
    reveal(2.25) { label("Yes", 340, 129) }
    reveal(3.50) { label("No", 342, 273) }

    func chip(_ labelText: String, _ x: CGFloat, _ y: CGFloat, _ w: CGFloat, selected: Bool = false) {
        box(x, y, w, 21, fill: selected ? 0x032240 : 0xedf3fa, stroke: selected ? 0x032240 : 0xcdd8e4)
        label(labelText, x + 8, y + 5, size: 7.4, ink: selected ? 0xffffff : 0x14202b)
    }

    reveal(2.7) {
        box(386, 123, 178, 85, fill: 0xfcfdfe, stroke: 0xd1d9e3)
        label("Existing User", 394, 133)
        chip("Usage Frequency", 394, 153, 78)
        chip("AI Glasses Brand", 477, 153, 79, selected: true)
        chip("Evaluation", 394, 179, 55)
        chip("Requirement", 453, 179, 65)
    }
    reveal(4) {
        box(386, 243, 191, 85, fill: 0xfcfdfe, stroke: 0xd1d9e3)
        label("Potential User", 394, 253)
        chip("Smart Device Usage", 394, 273, 91)
        chip("Usage Frequency", 489, 273, 80)
        chip("Purchase Willingness", 394, 298, 95)
        chip("Requirement", 493, 298, 68)
    }
    for group in 0..<3 {
        let y = CGFloat(149 + 41 * group)
        reveal(5.07 + CGFloat(group) * 0.53) {
            box(637, y, 112, 31, fill: 0xfcfdfe, stroke: 0xd1d9e3)
            label("Existing User Group \(group + 1)", 645, y + 9, size: 9.1)
        }
    }
    reveal(8) {
        box(831, 136, 144, 50, fill: 0xfcfdfe, stroke: 0xd1d9e3)
        label("Confirmation of participation", 839, 146, size: 9)
        label("Willingness to express", 839, 164, size: 9, ink: 0x667383, weight: .regular)
    }
}

let target = URL(fileURLWithPath: CommandLine.arguments[1])
let writer = try AVAssetWriter(outputURL: target, fileType: .mp4)
writer.shouldOptimizeForNetworkUse = true
let input = AVAssetWriterInput(mediaType: .video, outputSettings: [
    AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: width, AVVideoHeightKey: height,
    AVVideoCompressionPropertiesKey: [AVVideoAverageBitRateKey: 2_100_000]
])
let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
    kCVPixelBufferWidthKey as String: width,
    kCVPixelBufferHeightKey as String: height,
    kCVPixelBufferCGImageCompatibilityKey as String: true,
    kCVPixelBufferCGBitmapContextCompatibilityKey as String: true
])
writer.add(input)
guard writer.startWriting() else { throw writer.error! }
writer.startSession(atSourceTime: .zero)
guard let pool = adaptor.pixelBufferPool else { fatalError("Missing pixel buffer pool") }

for index in 0..<frameCount {
    while !input.isReadyForMoreMediaData {
        guard writer.status == .writing else { throw writer.error! }
        Thread.sleep(forTimeInterval: 0.003)
    }
    try autoreleasepool {
        var buffer: CVPixelBuffer?
        CVPixelBufferPoolCreatePixelBuffer(nil, pool, &buffer)
        guard let buffer else { fatalError("Unable to allocate a video frame") }
        CVPixelBufferLockBaseAddress(buffer, [])
        let bitmap = CGBitmapInfo.byteOrder32Little.rawValue | CGImageAlphaInfo.premultipliedFirst.rawValue
        guard let ctx = CGContext(data: CVPixelBufferGetBaseAddress(buffer), width: width, height: height,
                                  bitsPerComponent: 8, bytesPerRow: CVPixelBufferGetBytesPerRow(buffer),
                                  space: colorSpace, bitmapInfo: bitmap) else { fatalError("Unable to draw a video frame") }
        ctx.translateBy(x: 0, y: CGFloat(height))
        ctx.scaleBy(x: 1, y: -1)
        NSGraphicsContext.saveGraphicsState()
        NSGraphicsContext.current = NSGraphicsContext(cgContext: ctx, flipped: true)
        draw(ctx, time: CGFloat(index) / CGFloat(fps))
        NSGraphicsContext.restoreGraphicsState()
        CVPixelBufferUnlockBaseAddress(buffer, [])
        guard adaptor.append(buffer, withPresentationTime: CMTime(value: Int64(index), timescale: fps)) else {
            throw writer.error!
        }
    }
}
input.markAsFinished()
let completed = DispatchSemaphore(value: 0)
writer.finishWriting { completed.signal() }
completed.wait()
guard writer.status == .completed else { throw writer.error! }
