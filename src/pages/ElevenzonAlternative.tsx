import AlternativeLanding from "@/components/AlternativeLanding";
const ElevenzonAlternative = () => <AlternativeLanding
  brand="11zon" path="/11zon-alternative"
  metaTitle="11zon Alternative — Image and PDF Workflows | Docunova"
  metaDescription="Resize and compress images, convert image formats and prepare PDFs. Check actual dimensions, byte size and output before submitting a file."
  h1="Image and PDF tools for practical upload requirements"
  intro={[
    "An upload form can require a particular file type, pixel dimensions and byte allowance. These are separate conditions. Docunova provides local image tools for cropping, resizing, compression and format conversion, with related PDF tools in the same catalogue.",
    "Keep the original image and check the downloaded result. A conversion cannot invent detail missing from the source or guarantee that a receiving form accepts it. Requirements for subject position, background and photo age are outside the tool.",
  ]}
  comparison={[]}
  tools={[
    {name:"Resize Image",to:"/resize-image",blurb:"Set pixel dimensions; preserve the aspect ratio to avoid stretching."},
    {name:"Compress Image",to:"/compress-image",blurb:"Re-encode to JPEG and compare actual size and quality."},
    {name:"WebP to PNG",to:"/webp-to-png",blurb:"Preserve decoded pixels and transparency in PNG."},
    {name:"PNG to JPG",to:"/png-to-jpg",blurb:"Convert to a format without transparency; inspect the background."},
    {name:"Image to PDF",to:"/image-to-pdf",blurb:"Combine document photos into PDF pages."},
    {name:"Compress PDF",to:"/compress",blurb:"Compare presets; stronger settings can affect text selection."},
  ]}
  sections={[
    {heading:"A useful order for photo preparation",body:["Read the receiving form instructions. Crop to the required ratio, resize to the required dimensions, then compress if the byte count is too high. Repeat from the original rather than recompressing a previously degraded download.","Open image properties to check width, height, type and bytes. PNG can be larger than JPG for photographs; changing formats is not a quality upgrade. Transparent pixels cannot remain transparent in JPG."]},
    {heading:"Privacy depends on the operation",body:["Local image tools process pixels in the browser. AI tools send submitted content online. Some signed-in PDF workflows also upload finished PDFs to private account storage. Read Privacy & File Processing rather than assuming one privacy statement applies to every tool."]},
  ]}
  faqs={[
    {q:"Does compression guarantee a target size?",a:"No. Compare the actual result. Dimensions and quality affect size differently, and some images cannot meet a strict allowance while remaining readable."},
    {q:"Does PNG restore JPG quality?",a:"No. It stores decoded pixels without recovering detail already lost to JPEG compression."},
    {q:"Is Docunova affiliated with 11zon?",a:"No. It is independent; check the other service’s current terms directly when comparing providers."},
  ]}
/>;
export default ElevenzonAlternative;
