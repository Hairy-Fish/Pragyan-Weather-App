function About() {

    return (

        <div className="page">

            <div className="particles">

                <span>✦</span>
                <span>•</span>
                <span>✧</span>
                <span>•</span>
                <span>✦</span>
                <span>·</span>

            </div>

            <div className="page-content">

                <p className="small-text">
                    About the project
                </p>

                <h1>
                    About My Weather App
                </h1>

                <p className="page-description">

                    This weather application was created using
                    React and the OpenWeather API. It provides
                    current weather information in a simple and
                    easy-to-use interface.

                </p>

                <div className="feature-container">

                    <div className="feature-card">

                        <div className="feature-icon">
                            ◉
                        </div>

                        <h3>
                            City Selection
                        </h3>

                        <p>
                            Users can select different cities
                            and view their current weather
                            information.
                        </p>

                    </div>

                    <div className="feature-card">

                        <div className="feature-icon">
                            °
                        </div>

                        <h3>
                            Temperature
                        </h3>

                        <p>
                            Temperature can be displayed in
                            either Celsius or Fahrenheit using
                            the unit toggle.
                        </p>

                    </div>

                    <div className="feature-card">

                        <div className="feature-icon">
                            ≋
                        </div>

                        <h3>
                            Weather Details
                        </h3>

                        <p>
                            The application shows humidity,
                            wind speed, feels-like temperature
                            and weather conditions.
                        </p>

                    </div>

                    <div className="feature-card">

                        <div className="feature-icon">
                            ◐
                        </div>

                        <h3>
                            Dark Mode
                        </h3>

                        <p>
                            Users can switch between light and
                            dark mode using the button in the
                            navigation bar.
                        </p>

                    </div>

                    <div className="feature-card">

                        <div className="feature-icon">
                            ✦
                        </div>

                        <h3>
                            Dynamic Design
                        </h3>

                        <p>
                            The background decoration changes
                            depending on the current weather
                            condition.
                        </p>

                    </div>

                    <div className="feature-card">

                        <div className="feature-icon">
                            ↻
                        </div>

                        <h3>
                            Saved Settings
                        </h3>

                        <p>
                            The selected temperature unit and
                            theme are saved even after refreshing
                            the page.
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default About;