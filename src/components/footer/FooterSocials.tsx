import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

const FooterSocials = () => {
  return (
    <div className="mt-5 flex gap-4">
      <FaFacebook className="cursor-pointer transition hover:text-primary-500" />
      <FaInstagram className="cursor-pointer transition hover:text-primary-500" />
      <FaTwitter className="cursor-pointer transition hover:text-primary-500" />
    </div>
  );
};

export default FooterSocials;