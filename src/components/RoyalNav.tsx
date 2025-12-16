import divider from "../assets/divider.svg";
export default function RoyalNavbar() {
  return (
   <div>
     <div className="flex justify-center my-8">
      <img
        src={divider}
        alt="ornamental divider"
         style={{ height: "48px" }}
        className="w-full h-8 object-contain opacity-80"
      />
    </div>
   </div>
  );
}