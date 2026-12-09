import Foundation
import Vision
import ImageIO
var out:[[String:Any]]=[]
for p in CommandLine.arguments.dropFirst(){
 guard let s=CGImageSourceCreateWithURL(URL(fileURLWithPath:p) as CFURL,nil),let im=CGImageSourceCreateImageAtIndex(s,0,nil) else{continue}
 let r=VNRecognizeTextRequest();r.recognitionLevel = .accurate;r.recognitionLanguages=["es-ES","en-US"];r.usesLanguageCorrection=true
 try? VNImageRequestHandler(cgImage:im).perform([r])
 var t:[[String:Any]]=[]
 for o in r.results ?? []{ if let c=o.topCandidates(1).first,c.confidence>0.3{let b=o.boundingBox
  t.append(["t":c.string,"x":Double(b.midX),"y":1-Double(b.midY),"h":Double(b.height),"w":Double(b.width)])}}
 out.append(["f":(p as NSString).lastPathComponent,"txt":t])}
print(String(data:try! JSONSerialization.data(withJSONObject:out),encoding:.utf8)!)
