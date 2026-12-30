import PDFKit
import AppKit
let a=CommandLine.arguments,doc=PDFDocument(url:URL(fileURLWithPath:a[1]))!
print("pages",doc.pageCount,doc.page(at:0)!.bounds(for:.mediaBox))
for i in 0..<doc.pageCount{let p=doc.page(at:i)!,im=p.thumbnail(of:NSSize(width:1000,height:1415),for:.mediaBox)
let r=NSBitmapImageRep(data:im.tiffRepresentation!)!;try! r.representation(using:.png,properties:[:])!.write(to:URL(fileURLWithPath:"\(a[2])/p\(String(format:"%02d",i+1)).png"))}
