
import { FACEBOOK_LINK, INSTAGRAM_LINK, LINKEDIN_LINK, TWITTER_LINK, YOUTUBE_LINK } from "@/common/constants/companyDetails";
import MadeWithLoveInIndia from "@/components/(_common)/utils/MadeWithLoveInIndia";
import { Social } from "@/components/(frontend)/global/Footer/components/BottomRight";
import { InstagramLogoIcon } from "@radix-ui/react-icons";
import {
  FacebookIcon,
  LinkedinIcon,
  TwitterIcon,
  YoutubeIcon
} from "lucide-react";

export default function FrontendBlogFooter({ }: {}) {
  return (
    <footer className="mt-14 flex max-sm:flex-col-reverse items-center justify-end sm:justify-between">
      <MadeWithLoveInIndia
        hide
        withoutBorder
      />
      <div className="flex flex-col justify-start items-center gap-1 mb-6">
        <span className="text-xs">Follow Us</span>
        <div className="flex items-center justify-center sm:justify-end gap-3">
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
          <Social
            label="facebook"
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
            label="twitter"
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
        </div>
      </div>
    </footer>
  );
}
