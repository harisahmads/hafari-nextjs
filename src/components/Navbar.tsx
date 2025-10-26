import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
    return (
<nav className="max-w-6xl mx-auto flex flex-row justify-between md:justify-between items-center mt-10 pb-12 p-5">
    <Link href="/">
  <Image width={204} height={42} src="/assets/images/Frame 2.png" alt="" className=""/>
    </Link>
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
      <Link href="/"
        className="text-base text-[#5C4033] hover:font-semibold hover:text-[#E63946]"
      >
        Beranda
      </Link>
    </li>
    <li>
      <Link href="/"
        className="text-base text-[#5C4033] hover:font-semibold hover:text-[#E63946]"
      >
        Menu
      </Link>
    </li>
    <li>
      <Link href="/"
        className="text-base text-[#5C4033] hover:font-semibold hover:text-[#E63946]"
      >
        Paket
      </Link>
    </li>
    <li>
      <Link href="/"
        className="text-base text-[#5C4033] hover:font-semibold hover:text-[#E63946]"
      >
        Testimoni
      </Link>
    </li>
    <li>
      <Link href="/"
        className="text-base text-[#5C4033] hover:font-semibold hover:text-[#E63946]"
      >
        Tentang Kami
      </Link>
    </li>
  </ul>
  <div className="hidden md:flex flex-row items-center gap-x-3">
    <div className="bg-white rounded-full flex p-[12px] items-center">
      <Link href="/">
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
      </Link>
    </div>
    <a
      href="#"
      className="hover:bg-[#FFA94D] text-base bg-[#E63946] text-white py-3 rounded-3xl font-semibold px-6"
    >
      WhatsApp Kami
    </a>
  </div>
</nav>

    );
}


export default Navbar;