import HeaderMenu from "@/components/HeaderMenu";
import Container from "./Container";
import Logo from "./Logo";
import SearchBar from "@/components/SearchBar";
import CartIcon from "@/components/CartIcon";
import FavoriteButton from "@/components/FavoriteButton";
import SignIn from "@/components/SignIn";
import MobileMenu from "@/components/MobileMenu";

export default function Header() {
  return (
    <header className="bg-white py-5 border-b border-b-black">
      <Container className="flex items-cente justify-between text-lightColor">
        <div className="w-auto md:w-1/3 flex items-center gap-2.5 md:gap-0 justify-start">
          <MobileMenu />
          <Logo />
        </div>
        <HeaderMenu />
        <div className="w-auto md:w-1/3 flex justify-end items-center gap-5">
          <SearchBar />
          <CartIcon />
          <FavoriteButton />
          <SignIn />
        </div>
      </Container>
    </header>
  );
}
