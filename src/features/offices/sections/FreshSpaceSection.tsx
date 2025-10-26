export default function FreshSpaceSection() {
    return (
        <section className="showcases mx-auto py-12 px-5">
  <div className="flex flex-col items-center text-center gap-y-7">
    <div className="flex flex-col justify-around gap-y-10">
      <h1 className="text-[#5C4033] font-medium text-2xl lg:text-[30px] leading-none">
        Penawaran Kami
      </h1>
      <p className="text-base leading-loose text-gray-500">
        They trusted us to serve unforgettable flavors for their events,{" "}
        <br className="md:block hidden" />
        crafted with passion and premium ingredients.
      </p>
    </div>
    <div className="flex flex-wrap gap-y-10 md:gap-x-10 justify-center">


      <div className="group relative">
        <div className="group-hover:opacity-100 opacity-0 transition-all ease-in-out duration-500 absolute justify-center w-full bottom-6 flex">
          <a
            href="#"
            className="font-semibold shadow-2xl shadow-blue-500 bg-[#E63946] text-white px-4 py-3 rounded-2xl"
          >
            View Details
          </a>
        </div>
        <img
          src="/assets/images/niaga tani catering.jpg"
          alt=""
          className="group-hover:border-4 border-blue-500 w-[280px] h-[220px] rounded-2xl"
        />
      </div>


    </div>
  </div>
</section>
    );
}