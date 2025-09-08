import {
  FACEBOOK_LINK,
  INSTAGRAM_LINK,
  LINKEDIN_LINK,
  TWITTER_LINK,
  YOUTUBE_LINK
} from "@/common/constants/companyDetails";
import { Children, ClassNameType } from "@/common/types/reactTypes";
import { InstagramLogoIcon } from "@radix-ui/react-icons";
import {
  FacebookIcon,
  LinkedinIcon,
  TwitterIcon,
  YoutubeIcon
} from "lucide-react";
import Link from "next/link";

export default function FooterBottomRight() {
  return (
    <section className="max-sm:col-start-1 max-sm:row-start-3 flex max-sm:flex-col items-center justify-center sm:justify-end max-sm:py-5 gap-1.5 sm:gap-3.5 text-gray-600 text-sm">
      <span className="sm:text-[17px] font-medium">Follow Us:</span>
      <div className="flex items-center justify-center sm:justify-end gap-3">
        <Social
          label="LinkedIn"
          link={LINKEDIN_LINK}
        >
          <div className="w-8 h-8 bg-[#0A66C2] rounded-lg flex items-center justify-center hover:bg-[#004182] transition-colors duration-300">
            <LinkedinIcon
              strokeWidth={1.5}
              width={18}
              height={18}
              className="text-white"
            />
          </div>
        </Social>
        <Social
          label="Facebook"
          link={FACEBOOK_LINK}
        >
          <div className="w-8 h-8 bg-[#1877F2] rounded-lg flex items-center justify-center hover:bg-[#166FE5] transition-colors duration-300">
            <FacebookIcon
              strokeWidth={1.5}
              width={18}
              height={18}
              className="text-white"
            />
          </div>
        </Social>
        <Social
          label="Twitter"
          link={TWITTER_LINK}
        >
          <div className="w-8 h-8 bg-[#1DA1F2] rounded-lg flex items-center justify-center hover:bg-[#0C85D0] transition-colors duration-300">
            <TwitterIcon
              strokeWidth={1.5}
              width={18}
              height={18}
              className="text-white"
            />
          </div>
        </Social>
        <Social
          label="Instagram"
          link={INSTAGRAM_LINK}
        >
          <div className="w-8 h-8 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCB045] rounded-lg flex items-center justify-center hover:from-[#6A2C93] hover:via-[#E11717] hover:to-[#E6A23D] transition-all duration-300">
            <InstagramLogoIcon
              strokeWidth={0.5}
              width={18}
              height={18}
              className="text-white"
            />
          </div>
        </Social>
        {YOUTUBE_LINK && (
          <Social
            label="YouTube"
            link={YOUTUBE_LINK}
          >
            <div className="w-8 h-8 bg-[#FF0000] rounded-lg flex items-center justify-center hover:bg-[#CC0000] transition-colors duration-300">
              <YoutubeIcon
                strokeWidth={1.5}
                width={18}
                height={18}
                className="text-white"
              />
            </div>
          </Social>
        )}
      </div>
    </section>
  );
}

export const Social = ({
  label,
  link,
  children,
  className
}: {
  label: string;
  link: string;
  children: Children;
  className?: ClassNameType;
}) => {
  return (
    <Link
      href={link}
      className={`min-w-fit px-1 transition-all duration-300 hover:scale-110 hover:opacity-80 ${className || ""}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </Link>
  );
};
