export default function Info({ text1, text2, icon, title }) {
  return (
    <div className="flex items-center gap-3">
      <i style={{ fontSize: "2rem" }} className={icon}></i>
      <div>
        <h5 className="font-black text-[20px]">{title}</h5>
        <p className="text-sm text-gray-500">{text1}</p>
        <p className="text-sm text-gray-500">{text2}</p>
      </div>
    </div>
  );
}
