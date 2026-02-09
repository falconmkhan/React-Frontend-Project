
import UseEffect from "./UseEffect";

const Testimonial = () => {


    return (
        <>
            <UseEffect />

            {/* Banner Section  */}
            <div className="container-xxl py-5 bg-dark hero-header mb-5">
                <div className="container text-center my-5 pt-5 pb-4">
                    <h1 className="display-3 text-white mb-3 animated slideInDown">Testimonial</h1>
                </div>
            </div>
            {/* Banner Section  */}


            {/* Testimonial Seciton         */}
            <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
                <div className="container">
                    <div className="text-center">
                        <h5 className="section-title ff-secondary text-center text-primary fw-normal">Testimonial</h5>
                        <h1 className="mb-5">What Our Guests Say</h1>
                    </div>
                    <div className="owl-carousel testimonial-carousel">
                        <div className="testimonial-item bg-transparent border rounded p-4">
                            <i className="fa fa-quote-left fa-2x text-primary mb-3"></i>
                            <p>The food was exceptional and the atmosphere was warm and welcoming. Every dish was full of flavor and beautifully presented.</p>
                            <div className="d-flex align-items-center">
                                <img className="img-fluid flex-shrink-0 rounded-circle" src="assets/img/testimonial-1.jpg" style={{ width: "50px", height: "50px" }} />
                                <div className="ps-3">
                                    <h5 className="mb-1">John Miller</h5>
                                    <small>Food Blogger</small>
                                </div>
                            </div>
                        </div>

                        <div className="testimonial-item bg-transparent border rounded p-4">
                            <i className="fa fa-quote-left fa-2x text-primary mb-3"></i>
                            <p>A wonderful dining experience from start to finish. Friendly staff, great service, and delicious meals.</p>
                            <div className="d-flex align-items-center">
                                <img className="img-fluid flex-shrink-0 rounded-circle" src="assets/img/testimonial-2.jpg" style={{ width: "50px", height: "50px" }} />
                                <div className="ps-3">
                                    <h5 className="mb-1">Sophia Williams</h5>
                                    <small>Marketing Consultant</small>
                                </div>
                            </div>
                        </div>

                        <div className="testimonial-item bg-transparent border rounded p-4">
                            <i className="fa fa-quote-left fa-2x text-primary mb-3"></i>
                            <p>The quality of food and attention to detail really stood out. Perfect place for family dinners and special occasions.</p>
                            <div className="d-flex align-items-center">
                                <img className="img-fluid flex-shrink-0 rounded-circle" src="assets/img/testimonial-3.jpg" style={{ width: "50px", height: "50px" }} />
                                <div className="ps-3">
                                    <h5 className="mb-1">Matthew Brown</h5>
                                    <small>Business Owner</small>
                                </div>
                            </div>
                        </div>

                        <div className="testimonial-item bg-transparent border rounded p-4">
                            <i className="fa fa-quote-left fa-2x text-primary mb-3"></i>
                            <p>Fantastic service and incredible flavors. You can tell the chefs truly care about quality and customer satisfaction.</p>
                            <div className="d-flex align-items-center">
                                <img className="img-fluid flex-shrink-0 rounded-circle" src="assets/img/testimonial-4.jpg" style={{ width: "50px", height: "50px" }} />
                                <div className="ps-3">
                                    <h5 className="mb-1">Olivia Davis</h5>
                                    <small>Travel Enthusiast</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Testimonial Seciton         */}

        </>
    )
}

export default Testimonial