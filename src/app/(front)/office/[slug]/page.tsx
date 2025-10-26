export default function OfficeSpaceDetailPage()
{
    return (
        <>
        <nav className="max-w-6xl mx-auto flex flex-row justify-between md:justify-between items-center mt-10 pb-12 p-5">
  <img src="/assets/images/Frame 2.png" alt="" className="w-fit h-[42px]" />
  {/* Tombol Hamburger (baru ditambahkan) */}
  <button id="menu-toggle" className="block md:hidden">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-8 w-8 text-[#5C4033]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 6h16M4 12h16M4 18h16"
      />
    </svg>
  </button>
  <ul
    id="menu"
    className="hidden md:flex flex-row gap-x-7 absolute md:static md:bg-transparent top-[70px] md:w-auto p-4 md:p-0 shadow-md md:shadow-none rounded-2xl right-5 mt-5 text-right w-fit bg-[#F1F4F5]"
  >
    <li>
      <a
        href="#"
        className="text-base text-[#5C4033] hover:font-semibold hover:text-[#E63946]"
      >
        Beranda
      </a>
    </li>
    <li>
      <a
        href="#"
        className="text-base text-[#5C4033] hover:font-semibold hover:text-[#E63946]"
      >
        Menu
      </a>
    </li>
    <li>
      <a
        href="#"
        className="text-base text-[#5C4033] hover:font-semibold hover:text-[#E63946]"
      >
        Paket
      </a>
    </li>
    <li>
      <a
        href="#"
        className="text-base text-[#5C4033] hover:font-semibold hover:text-[#E63946]"
      >
        Testimoni
      </a>
    </li>
    <li>
      <a
        href="#"
        className="text-base text-[#5C4033] hover:font-semibold hover:text-[#E63946]"
      >
        Tentang Kami
      </a>
    </li>
  </ul>
  <div className="hidden md:flex flex-row items-center gap-x-3">
    <div className="bg-white rounded-full flex p-[12px] items-center">
      <a href="">
        <svg
          width={25}
          height={24}
          viewBox="0 0 25 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8 7.67001V6.70001C8 4.45001 9.81 2.24001 12.06 2.03001C14.74 1.77001 17 3.88001 17 6.51001V7.89001"
            stroke="#080C2E"
            strokeWidth={2}
            strokeMiterlimit={10}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.50001 22H15.5C19.52 22 20.24 20.39 20.45 18.43L21.2 12.43C21.47 9.99 20.77 8 16.5 8H8.50001C4.23001 8 3.53001 9.99 3.80001 12.43L4.55001 18.43C4.76001 20.39 5.48001 22 9.50001 22Z"
            stroke="#080C2E"
            strokeWidth={2}
            strokeMiterlimit={10}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.9955 12H16.0045"
            stroke="#080C2E"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.99451 12H9.00349"
            stroke="#080C2E"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="19.5" cy={7} r={4} fill="#FF3232" />
        </svg>
      </a>
    </div>
    <a
      href="#"
      className="hover:bg-[#FFA94D] text-base bg-[#E63946] text-white py-3 rounded-3xl font-semibold px-6"
    >
      WhatsApp Kami
    </a>
  </div>
</nav>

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