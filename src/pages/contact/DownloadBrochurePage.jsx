import { StarTypeThree, StarTypeTwo } from '@/components/Stars'
import PageHeader from '../components/PageHeader'
import ScrollReveal from '@/components/ScrollReveal/ScrollReveal'
import EnquireForm from '@/components/forms/EnquireForm'
import Image from '@/components/Image'

const DownloadBrochurePage = () => {
    return (
        <>
            <PageHeader
                pageTitle={"Download brochure"}
                starsChildren={
                    <>
                        <StarTypeTwo className="star-left-top" />
                        <StarTypeThree className="star-right-single !right-[10%]" />
                    </>
                }
            />

            <section className={"enquire_sec !pt-0 download_brochure_sec"}>
                <div className="container">

                    <div className="enquire_box flex flex-col md:flex-row">
                        <div className="left_wrapper w-full md:w-[40%]">
                            <ScrollReveal direction="fade-left">
                                <div className="character_img">
                                    <Image src={"/images/character_4.png"} />
                                </div>
                            </ScrollReveal>
                        </div>

                        <div className="right_wrapper w-full md:w-[60%]">
                            <h3 className="form_title">
                                Share Your <br /> Contact Details
                            </h3>

                            <EnquireForm />
                        </div>
                    </div>
                </div>

                <StarTypeTwo className="star-left-top bottom-[0%] right-[8%] !left-auto" />
            </section>
        </>
    )
}

export default DownloadBrochurePage