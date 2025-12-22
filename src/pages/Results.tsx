// import bg from "../assets/finalImage.jpg";
// import stu from "../assets/stu.jpg";
// import f from "../assets/-fotor-bg-remover-2025121713333.png";

// const QueenSelection = () => {
//   const winners = [
//     { id: 1, name: "Ma Yu Thinzar Nwe", photo: stu },
//     { id: 2, name: "Aye Chan Mon", photo: stu },
//     { id: 3, name: "Hnin Ei Phyo", photo: stu },
//     { id: 1, name: "Ma Yu Thinzar Nwe", photo: stu },
//     { id: 2, name: "Aye Chan Mon", photo: stu },
//     { id: 3, name: "Hnin Ei Phyo", photo: stu },
//     { id: 1, name: "Ma Yu Thinzar Nwe", photo: stu },
//     { id: 2, name: "Aye Chan Mon", photo: stu },
//     { id: 3, name: "Hnin Ei Phyo", photo: stu },
//     { id: 1, name: "Ma Yu Thinzar Nwe", photo: stu },
//     { id: 2, name: "Aye Chan Mon", photo: stu },
//     { id: 3, name: "Hnin Ei Phyo", photo: stu },
//   ];
//   return (
//     <div
//       style={{
//         backgroundImage: `url(${bg})`,
//         backgroundAttachment: "fixed",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//       }}
//       className="flex flex-col pt-60 min-h-screen max-w-full bg-linear-to-bl bg-white  bg-repeat"
//     >
//       <div className="absolute top-10 w-full text-center text-[#A7AE9F] font-bold text-4xl tracking-[10px]">Final Result</div>
//       {winners.map((winners) => (
//         <div className="" key={winners.id}>
//           <div className="flex mt-10 justify-center items-centerg">
//             <p className="font-extrabold text-[#D6B681] font-display tracking-[10px] text-3xl">QUEEN</p>
//           </div>

//           <div className="flex justify-center">
//             <div
//               className="
//               relative
//               w-200 h-95
//               sm:w-[500] sm:h-100
//               md:w-125 md:h-112.5
//             "
//               style={{
//                 backgroundImage: `url(${f})`,
//                 backgroundRepeat: "no-repeat",
//                 backgroundPosition: "center",
//                 backgroundSize: "cover",
//               }}
//             >
//               <img
//                 src={stu}
//                 alt="Student"
//                 className="
//                 absolute top-1/2 left-1/2 
//                 w-38.75 h-50
//                 sm:w-45 sm:h-65
//                 md:w-52.5 md:h-75
//                 object-cover
//                 rounded-[60%/60%]
//                 -translate-x-1/2 -translate-y-1/2
//               "
//               />
//             </div>
//           </div>
//           <div className="flex w-full justify-center">
//             <p className="text-center flex justify-center -mt-8 m-10 p-2  rounded-3xl bg-[#F8F2CC]">{winners.name}</p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default QueenSelection;





function Results() {
  return (
    <div>Results</div>
  )
}

export default Results