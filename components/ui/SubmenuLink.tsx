import Link from "next/link";

type SubmenuLinkProps = {
  readonly href: string;
  readonly label: string;
  readonly mobile?: boolean;
  readonly onClick?: () => void;
};

const indicatorClasses =
  "before:absolute before:block before:h-[14px] before:w-[14px] before:bg-[url('/assets/intro-diamond-ornament.svg')] before:bg-cover before:bg-center before:bg-no-repeat before:opacity-0 before:transition-opacity before:duration-[300ms] before:ease-out hover:before:opacity-100 focus-visible:before:opacity-100";
const labelClassName = "block";

export function SubmenuLink({ href, label, mobile = false, onClick }: SubmenuLinkProps) {
  const linkClassName = mobile
    ? `relative mx-[10px] my-[5px] ml-[35px] block pl-[5px] font-ui text-[16px] font-semibold leading-[1.4] !text-on-brand no-underline transition-[color,padding-left] duration-[300ms] ease-out ${indicatorClasses} before:left-[2px] before:top-[7px] hover:pl-[23px] hover:!text-brand-soft focus-visible:pl-[23px] focus-visible:!text-brand-soft`
    : `relative block px-[30px] py-[17px] pr-[48px] font-ui text-[13px] font-semibold leading-normal tracking-[0.78px] !text-on-brand no-underline transition-[color,padding-left] duration-[300ms] ease-out ${indicatorClasses} before:left-[26px] before:top-[19px] hover:pl-[48px] hover:!text-brand-soft focus-visible:pl-[48px] focus-visible:!text-brand-soft`;

  return (
    <Link className={linkClassName} href={href} onClick={onClick}>
      <span className={labelClassName}>
        {label}
      </span>
    </Link>
  );
}
