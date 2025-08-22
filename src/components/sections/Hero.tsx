import { Button } from "../shared/Button";
import { Container } from "../shared/container";
import { Paragraph } from "../shared/paragraph";
import { Numbers } from "./Numbers";

export const Hero = () => {
  return (
    <section className="relative pt-32 lg:pt-36">
      <Container className="flex flex-col lg:flex-row gap-10 lg:gp-12">
        {/* Background gradients */}
        <div className="absolute w-full lg:w-1/2 inset-y-0 lg:right-0">
          <span
            className="absolute -left-6 md:left-4 top-24 lg:top-28 w-24 h-24 rotate-90 skew-x-12 
            rounded-3xl bg-gradient-to-r from-blue-600 to-violet-600 
            blur-xl opacity-60 lg:opacity-95 lg:block hidden"
          ></span>

          <span
            className="absolute right-4 bottom-12 w-24 h-24 rounded-3xl 
            bg-primary blur-xl opacity-80"
          ></span>
        </div>

        {/* Hero content */}
        <div
          className="relative flex flex-col items-center text-center 
          lg:text-left lg:py-8 lg:items-start lg:max-w-none 
          max-w-3xl mx-auto lg:mx-0 lg:flex-1 lg:w-1/2"
        >
          {/* Heading */}
          <h1 className="text-heading-1 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold">
            Think Beyond{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">
              Think AI
            </span>
          </h1>

          {/* Paragraph */}
          <Paragraph className="mt-8">
            At ElevateAI, we turn complex challenges into intelligent
            solutions. From automating workflows to predicting trends, our AI
            technology empowers businesses to stay ahead of the competition and
            achieve sustainable success.
          </Paragraph>

          {/* CTA Section */}
          <div className="mt-10 w-full flex max-w-md mx-auto lg:mx-0">
            <div className="flex sm:flex-row flex-col gap-5 w-full">
              <form
                action="#"
                className="py-1 pl-6 w-full pr-1 flex gap-3 items-center text-heading-3
                  shadow-lg shadow-box-shadow border border-box-border
                  bg-box-bg rounded-full ease-linear 
                  focus-within:bg-body focus-within:border-primary"
              >
                <span className="min-w-max pr-2 border-r border-box-border">
                  {/* Email Icon */}
                  <svg
                    aria-hidden="true"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" ry="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </span>
                <input type="email" 
                placeholder="eleavateAI4@gmail.com"
                className="w-full py-3 outline-none bg-transparent"/>
                <Button className="min-w-max text-white ">
                    <span className="relative z-[5]">Get Started </span>
                </Button>
                
              </form>
            </div>
          </div>
        </div>

        <div className=" flex flex-1 lg:w-1/2 lg:h-auto relative lg:max-w-none lg:mx-0 mx-auto max-w-3xl">
            <img 
             
    src="https://images.pexels.com/photos/8728383/pexels-photo-8728383.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
     alt="AI Automation"
     width={2350}
     height={2359}
    className="lg:absolute lg:w-full lg:h-full rounded-3xl object-cover lg:max-h-none max-h-96"
            />
        </div>
      </Container>
      <Numbers />
    </section>
  );
};