import { services } from "../../utils/services-data";
import { Service } from "../cards/Service";
import { Container } from "../shared/container";
import { Paragraph } from "../shared/paragraph";
import { Title } from "../shared/Title";

export const Services = () => {
return<section id="Services">
    {" "}
    <Container className="space-y-10 md:space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4"> 
        <Title> What We Do </Title>
        <Paragraph>
             We craft solutions that combine creativity,
             technology, and strategy — helping businesses grow faster,
             smarter, and stronger. Our Services Include :
        </Paragraph>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service,key) => (

            <Service
            key= {key}
            title={service.title}
            description={service.description}
            icon={service.icon}
              />
            ))}
        
        </div>
    </Container>
</section>;

}