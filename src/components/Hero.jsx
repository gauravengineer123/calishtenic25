import React from 'react';

export default function Hero() {
    return (
        <>
            <main>
                <article>

                    <section className="section hero bg-dark has-after has-bg-image" id="hero" aria-label="hero" data-section
                        style={{ backgroundImage: "url('/assets/images/Untitle.png')" }}>
                        <div className="container">

                            <div className="hero-content">
                                <p className="hero-subtitle">
                                    <strong className="strong">The Best</strong>Fitness Club
                                </p>

                                <h1 className="h1 hero-title">Work Hard To Get Better Life</h1>

                                <p className="section-text">
                                    Take your skills to the next level with more challenging exercises and techniques.Master advanced Calisthenics.
                                </p>
                                <div className="flex flex-wrap gap-4 mt-8">
                                    <a href="#" className="btn btn-primary">Get Started</a>
                                    <button
                                        onClick={() => window.open('/signin.html', '_blank')}
                                        className="border border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-black transition-all"
                                    >
                                        Sign Up
                                    </button>
                                </div>
                            </div>

                            <div className="hero-banner">

                                <img src="/assets/images/Untitled.png" width="110px" height="130px" alt="hero banner" className="w-100" />

                                <img src="/assets/images/hero-circle-one.png" width="666" height="666" aria-hidden="true" alt=""
                                    className="circle circle-1" />
                                <img src="/assets/images/hero-circle-two.png" width="666" height="666" aria-hidden="true" alt=""
                                    className="circle circle-2" />

                                <img src="/assets/images/heart-rate.svg" width="255" height="270" alt="heart rate"
                                    className="abs-img abs-img-1" />
                                <img src="/assets/images/calories.svg" width="348" height="224" alt="calories" className="abs-img abs-img-2" />

                            </div>
                        </div>
                    </section>

                </article>
            </main>
        </>
    );
}
