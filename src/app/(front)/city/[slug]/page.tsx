import Navbar from "@/src/components/Navbar";
export default function CitySpaceDetailPage()
{
    return (
        <>

        <Navbar/>

    <section className="hero max-w-6xl mx-auto py-12 px-5">
  <div className="flex flex-col gap-y-10 md:flex-row items-center justify-evenly">
    <div className="flex flex-col gap-y-8 md:basis-2/4 lg:basis-3/6">
      <div className="items-center w-fit gap-x-2 px-3 py-2 small-badge flex flex-row bg-white rounded-full">
        <svg
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
            stroke="#E63946"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.99998 3H8.99998C7.04998 8.84 7.04998 15.16 8.99998 21H7.99998"
            stroke="#E63946"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 3C16.95 8.84 16.95 15.16 15 21"
            stroke="#E63946"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 16V15C8.84 16.95 15.16 16.95 21 15V16"
            stroke="#E63946"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 9.00001C8.84 7.05001 15.16 7.05001 21 9.00001"
            stroke="#E63946"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="text-sm font-semibold text-[#5C4033]">
          Serving all areas in Jabodetabek
        </p>
      </div>
      <div className="flex gap-y-2 flex-col">
        <h1 className="text-[#5C4033] font-thin text-3xl lg:text-[50px] leading-none">
          Hidangan <br className="md:block hidden" />
          Istimewa untuk
        </h1>
        <h1 className="text-[#5C4033] font-medium text-3xl lg:text-[70px] leading-none">
          Momen Tak <br className="md:block hidden" />
          Terlupakan
        </h1>
      </div>
      <p className="text-base leading-loose text-gray-500">
        Pesan Catering Hari Ini Gratis Konsultasi Menu!
      </p>
      <a
        href="#"
        className="w-full text-center lg:w-fit text-lg hover:bg-[#FFA94D] text-base bg-[#E63946] text-white px-4 py-4 rounded-3xl font-semibold"
      >
        Pesan Sekarang
      </a>
    </div>
    <div className="flex flex-row items-center">
      <img
        src="/assets/images/illustration-header.jpg"
        className="h-[397px] lg:h-[550px] md:basis-2/4 rounded-4xl"
        alt=""
      />
    </div>
  </div>
</section>
</>
    );
}