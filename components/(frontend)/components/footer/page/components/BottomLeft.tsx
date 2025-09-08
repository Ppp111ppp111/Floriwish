// utils
import { FACEBOOK_LINK, INSTAGRAM_LINK, LINKEDIN_LINK, TWITTER_LINK, YOUTUBE_LINK } from "@/common/constants/companyDetails";
import { Children, ClassNameType } from "@/common/types/reactTypes";
import { InstagramLogoIcon } from "@radix-ui/react-icons";
import { FacebookIcon, LinkedinIcon, TwitterIcon, YoutubeIcon } from "lucide-react";
import Link from "next/link";
import { memo } from "react";

function FooterBottomLeft() {
  return (
    <div className="flex text-charcoal-3 text-sm items-center justify-center max-sm:mt-3 max-sm:mb-3 sm:justify-end gap-2 sm:mr-12 min-[1300px]:mr-0">
      <span className="mr-1 max-sm:hidden">Socials: </span>
      <Social
        label="Instagram"
        path={INSTAGRAM_LINK}
      >
        <div className="w-7 h-7 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCB045] rounded-md flex items-center justify-center hover:from-[#6A2C93] hover:via-[#E11717] hover:to-[#E6A23D] transition-all duration-300">
          <InstagramLogoIcon
            strokeWidth={0.5}
            width={16}
            height={16}
            className="text-white"
          />
        </div>
      </Social>
      <Social
        label="facebook"
        path={FACEBOOK_LINK}
      >
        <div className="w-7 h-7 bg-[#1877F2] rounded-md flex items-center justify-center hover:bg-[#166FE5] transition-colors duration-300">
          <FacebookIcon
            strokeWidth={1.5}
            width={16}
            height={16}
            className="text-white"
          />
        </div>
      </Social>
      {YOUTUBE_LINK && (
        <Social
          label="YouTube"
          path={YOUTUBE_LINK}
        >
          <div className="w-7 h-7 bg-[#FF0000] rounded-md flex items-center justify-center hover:bg-[#CC0000] transition-colors duration-300">
            <YoutubeIcon
              strokeWidth={1.5}
              width={16}
              height={16}
              className="text-white"
            />
          </div>
        </Social>
      )}
      {LINKEDIN_LINK && (
        <Social
          label="LinkedIn"
          path={LINKEDIN_LINK}
        >
          <div className="w-7 h-7 bg-[#0A66C2] rounded-md flex items-center justify-center hover:bg-[#004182] transition-colors duration-300">
            <LinkedinIcon
              strokeWidth={1.5}
              width={16}
              height={16}
              className="text-white"
            />
          </div>
        </Social>
      )}
      {TWITTER_LINK && (
        <Social
          label="Twitter"
          path={TWITTER_LINK}
        >
          <div className="w-7 h-7 bg-[#1DA1F2] rounded-md flex items-center justify-center hover:bg-[#0C85D0] transition-colors duration-300">
            <TwitterIcon
              strokeWidth={1.5}
              width={16}
              height={16}
              className="text-white"
            />
          </div>
        </Social>
      )}
    </div>
  );
}

function SocialComponent({
  label,
  path,
  children,
  className
}: {
  label: string;
  path: string;
  children: Children;
  className?: ClassNameType;
}) {
  return (
    <Link
      href={path}
      prefetch={false}
      className={`min-w-fit transition-all duration-300 hover:scale-110 hover:opacity-90 ${className || ""}`}
      target="_blank"
      rel="noopener noreferrer"
      title={`Follow us on ${label}`}
    >
      {children}
    </Link>
  );
}

export const Social = memo(SocialComponent);

export default memo(FooterBottomLeft);
