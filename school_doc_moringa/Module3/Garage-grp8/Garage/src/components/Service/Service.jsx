// use userContext to pass data
import React, { useState } from 'react'
import 'ServiceList.css'
import ServiceCard from 'components/SerrviceCard'


function ServiceList({ services }) {
    const [services] = useState(
    //     {
    //         name:"Painting "
    //             image:
    //         description "Get the best Painting work for your car "
    //     }, {"
    //         name: "Body Restoration"
    //             image:
    //     description: "Damaged Car worry less"
    // }, {
    //     name:"Detail Cleaning "
    //         image:
    //     description:" Get that fresh new look from us "
    // }, {
    //     name:"Engine "
    //         image:
    //     description: "Engine issues or wanna upgrade it "
    // }
    // , {
    //     name:"Lights n Sound " 
    //         image:
    //     description:"Restore or upgrade youur lights n sound from the best "
    // }
    )

    return (
        <>
       
            <div className='services'>
                {services.map(service => <Servicecard key={service.name} service={service} />)}
            </div>
        </>
    )
}

export default ServiceList
