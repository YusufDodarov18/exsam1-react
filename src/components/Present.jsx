import RedeemIcon from "@mui/icons-material/Redeem";

function Present({text,span}) {
  return (
    <div className="flex gap-2 items-center">
      <button className="bg-[#262626] rounded-2xl p-1 text-white">
        <RedeemIcon />
      </button>
      <p className="font-bold">
        {text} <br /> <span className="text-red-500">{span}</span>
      </p>
    </div>
  );
}

export default Present;
