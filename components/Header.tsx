import HeaderMenu from "@/components/HeaderMenu";
import Container from "./Container";
import Logo from "./Logo";
import SearchBar from "@/components/SearchBar";
import CartIcon from "@/components/CartIcon";
import FavoriteButton from "@/components/FavoriteButton";

export default function Header() {
  return (
    <header className="bg-white py-5 border-b border-b-black">
      <Container className="flex items-cente justify-between">
        <Logo />
        <HeaderMenu />
        <div className="w-auto md:w-1/3 flex justify-end gap-5">
          <SearchBar />
          <CartIcon />
          <FavoriteButton />
        </div>
      </Container>
    </header>
  );
}
