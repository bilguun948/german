import bannerImage from "../assets/banner.jpg";

export default function Banner() {
return(
    <>
    <div className="w-full">
    <img src={bannerImage} alt="Banner" className="w-full h-72 object-cover" />
    <div className="mx-auto container">
    <h1 className="text-3xl absolute top-20 w-1/2 lg:top-28 text-gray-800">Бид танд шалгалтандаа тэнцэхэд туслах болно</h1>
    </div>
    </div>
    </>
)
}