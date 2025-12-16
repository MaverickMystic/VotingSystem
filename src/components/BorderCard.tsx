type PhotoPreviewProps = {
    preview?: string | undefined;
    border?: string|null;
}
function BorderCard({preview,border}:PhotoPreviewProps) {
  return (
          <div
                className="relative w-96 h-96"
                style={{
                  backgroundImage: `url(${border})`, // your SVG frame
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                  width: "350px",
                  backgroundSize: "cover",
                  height: "450px",
                }}
              >
                {/* Student photo inside */}
                <img
                  src={preview}
                  alt="Student"
                  className="absolute top-1/2 left-1/2 w-53 pr-1 h-80 object-cover rounded-[60%/60%] -translate-x-1/2 -translate-y-1/2"
                />
              </div>
  )
}

export default BorderCard