import { Marquee } from "@/components/quadra-shadcn/animations/marquee";

type BrandList = {
  image: string;
  lightimg: string;
  name: string;
};

export default function MarqueeBrandsDemo() {
  const brandList: BrandList[] = [
    {
      image: "/assets/brand-logo/logoipsum-1.svg",
      lightimg:
        "/assets/brand-logo/logoipsum-light-1.svg",
      name: "Brand 1",
    },
    {
      image: "/assets/brand-logo/logoipsum-2.svg",
      lightimg:
        "/assets/brand-logo/logoipsum-light-2.svg",
      name: "Brand 2",
    },
    {
      image: "/assets/brand-logo/logoipsum-3.svg",
      lightimg:
        "/assets/brand-logo/logoipsum-light-3.svg",
      name: "Brand 3",
    },
    {
      image: "/assets/brand-logo/logoipsum-4.svg",
      lightimg:
        "/assets/brand-logo/logoipsum-light-4.svg",
      name: "Brand 4",
    },
    {
      image: "/assets/brand-logo/logoipsum-5.svg",
      lightimg:
        "/assets/brand-logo/logoipsum-light-5.svg",
      name: "Brand 5",
    },
  ];

  return (
    <>
      <Marquee className="[--duration:20s] p-0" pauseOnHover>
        {brandList.map((brand, index) => (
          <div key={index}>
            <img
              src={brand.image}
              alt={brand.name}
              className="w-36 h-8 mr-6 lg:mr-20 dark:hidden"
            />
            <img
              src={brand.lightimg}
              alt={brand.name}
              className="hidden dark:block w-36 h-8 mr-12 lg:mr-20"
            />
          </div>
        ))}
      </Marquee>
    </>
  );
}
