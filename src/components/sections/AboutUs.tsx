import { Info } from "../cards/Info"
import { Container } from "../shared/container"
import { Paragraph } from "../shared/paragraph"
import { Title } from "../shared/Title"

export const AbooutUs = () => {
    return <section id="about-us">
        <Container className="flex flex-cols md:flex-row gap-10 lg:gap-12 items-center">
            <div className="w-full md:w-1/2 lg:w-1/2 ">
                <div className="w-full h-80 sm:h-96 relative ">
                    <img src="https://images.pexels.com/photos/8728286/pexels-photo-8728286.jpeg"
                    className="w-full h-full object-cover rounded-3xl shadow-lg relative z-10" 
                    alt="About Our Mission"
                    />
                </div>
            </div>
            <div className="w-full md:w-7/12 lg:w-1/2 flex flex-col">
            <Title>About Our AI solutions</Title>
            <Paragraph>
                At our core, we believe in creating solutions that make a real difference. 
                We are not just about design and technology—we are about people, stories, and results.
                 Every project is a journey we take together with our clients, 
                 turning challenges into opportunities and visions into reality.
            </Paragraph>

            <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
                <Info title="Mission" 
                description="“Empowering businesses with innovative, reliable, 
                and impactful solutions”">
                    <svg
                     xmlns="https://www.w3.org/2000/svg"
                     width="30"
                     fill="none"
                     viewBox="0 0 24 24"
                     strokeWidth="1.5"
                     stroke="currentColor"
                     className=" bg-body w-4 h-4 sm:w-5 sm:h-5"

                    >
                        <path 
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.75 13.5l10.5-11.25l12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                        />
                
                    </svg>
                </Info>

                <Info title="Vision" 
                      description="“To be a global leader in digital growth
                       and transformation.”">
                    <svg
                     xmlns="https://www.w3.org/2000/svg"
                     width="30"
                     fill="none"
                     viewBox="0 0 24 24"
                     strokeWidth="1.5"
                     stroke="currentColor"
                     className=" bg-body w-4 h-4 sm:w-5 sm:h-5"

                    >
                        <path 
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.75 13.5l10.5-11.25l12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                        />
                
                    </svg>
                </Info>

            </div>

            </div>
        </Container>
    </section>
}