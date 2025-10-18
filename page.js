import React from 'react';

export default function Garage() {
    return (
        <div className="min-h-screen bg-black font-['Inter']">
 <div className="relative flex flex-col items-center w-full h-full min-h-[500px] md:min-h-[900px] md:px-20 bg-black md:rounded-[80px] pb-20 md:pb-40">
                <div className="hidden md:flex flex-row justify-between items-center w-full max-w-[1200px] h-[90px] bg-[#3b3b3b] py-2 px-6 mt-4 rounded-b-3xl">
                    <img src="https://themehealer.com/php-template/crank-php/assets/images/resources/logo-1.png" className="h-10" alt="Logo" />
                     <div className="flex flex-row space-x-8 ml-10">
                        <div className="font-bold text-red-600 text-lg cursor-pointer transition duration-300">
                            Home</div>
                        <div className="font-bold text-white text-lg hover:text-red-600 cursor-pointer transition duration-300">
                            About Us</div>
                        <div className="font-bold text-white text-lg hover:text-red-600 cursor-pointer transition duration-300">
                            Pages</div>
                        <div className="font-bold text-white text-lg hover:text-red-600 cursor-pointer transition duration-300">
                            Services</div>
                        <div className="font-bold text-white text-lg hover:text-red-600 cursor-pointer transition duration-300">
                            Shop</div>
                        <div className="font-bold text-white text-lg hover:text-red-600 cursor-pointer transition duration-300">
                            Blog</div>
                        <div className="font-bold text-white text-lg hover:text-red-600 cursor-pointer transition duration-300">
                            Contact</div>
                    </div>
                     <div className="flex items-center space-x-2 ml-auto">
                        <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold hover:bg-red-600 transition cursor-pointer">
                            F</div>
                        <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold hover:bg-red-600 transition cursor-pointer">
                            X</div>
                        <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold hover:bg-red-600 transition cursor-pointer">
                            I</div>
                        <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold hover:bg-red-600 transition cursor-pointer">
                            P</div>
                        <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white transition cursor-pointer text-2xl pb-1 ml-4">
                            ≡
                        </div>
                    </div>
                </div>
            <div className="flex flex-col md:flex-row h-auto w-full max-w-[1200px] justify-between items-center px-6 sm:px-10 mt-10 md:mt-16 z-10">
                <div className="flex flex-col w-full md:w-1/2 pr-0 md:pr-12 mb-10 md:mb-0 text-center md:text-left">
                        <h1 className="text-white font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight">
                            Where Quality Service Meets The
                            <span className="text-red-600 block">Open Road</span>
                        </h1>
                        <p className="text-white text-base sm:text-lg mt-6 md:mt-10 font-medium opacity-80">
                            Car service is essential to maintaining the performance and longevity of your vehicle. From oil changes to major repairs, we ensure your vehicle's optimal function.
                        </p>
                        <div className="flex flex-row items-center justify-center md:justify-start space-x-6 mt-10 md:mt-12">
                        <div className="py-3 px-6 sm:py-4 sm:px-8 font-bold text-base sm:text-xl rounded-full border-2 border-red-600 text-white 
                                          hover:bg-red-600 transition duration-300 cursor-pointer">
                                GET STARTED
                            </div>
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-black flex items-center justify-center 
                                          hover:bg-red-600 transition duration-300 cursor-pointer shadow-xl shadow-red-500/50 text-red-600 hover:text-white text-xl sm:text-2xl font-bold">
                                ► </div>
                        </div>
                    </div>
                    <div className="hidden md:block w-1/2">
                        <img
                            className="rounded-[50px] shadow-2xl w-full max-h-[600px] object-cover"
                            src="https://themehealer.com/php-template/crank-php/assets/images/resources/main-slider-img-2.jpg"
                            alt="Car service garage"
                        />
                    </div>
                </div>
      <div className="bg-white w-11/12 md:max-w-[1000px] h-auto p-5 md:h-[180px]
                    absolute -bottom-[150px] md:bottom-[-90px] rounded-3xl shadow-2xl shadow-black/30 border
                    border-gray-100 flex flex-col md:flex-row items-center justify-around space-y-5 md:space-y-0 md:px-10">
                    <div className="flex flex-col items-center">
                        <div className="font-extrabold text-4xl sm:text-6xl text-gray-800">600+</div>
                        <p className="text-gray-500 font-medium mt-1 text-sm sm:text-base">Team member</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="font-extrabold text-4xl sm:text-6xl text-gray-800">2k+</div>
                        <p className="text-gray-500 font-medium mt-1 text-sm sm:text-base">Service Complete</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="font-extrabold text-4xl sm:text-6xl text-gray-800">53+</div>
                        <p className="text-gray-500 font-medium mt-1 text-sm sm:text-base">Winning award</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="font-extrabold text-4xl sm:text-6xl text-gray-800">3k+</div>
                        <p className="text-gray-500 font-medium mt-1 text-sm sm:text-base">Client Review</p>
                    </div>
                </div>
            </div>
 <div className="flex flex-col items-center w-full bg-white px-4 md:px-0 mx-auto mt-[200px] md:mt-[300px] mb-20 md:mb-[200px]
           md:h[600px] md:mx-[100px] md:my-[200px]xl:max-w-[1400px] rounded-[50px] shadow-2xl p-8 sm:p-12 md:p-16 dark:bg-black dark:border-white dark:text-white">
                <div className="text-white-600 font-bold text-base sm:text-lg mb-2 tracking-widest dark-text:white">
                    LATEST SERVICE
                </div>
                <div className="font-extrabold text-3xl sm:text-4xl md:text-5xl text-center text-gray-900 mb-10 md:mb-16 dark:text-white">
                    Your Trusted Car Provider <br className="hidden sm:block"/> Keeping Your Vehicle
                </div>
                
                <div className="flex flex-wrap justify-center items-stretch gap-6 md:gap-10 max-w-7xl">
                    <div className="group flex flex-col items-center p-6 sm:p-8 w-full sm:w-[300px] h-[350px] rounded-2xl border-2 border-gray-100 shadow-lg 
                                  transition-all duration-700 cursor-pointer justify-start
                                  hover:bg-gray-900 hover:bg-gradient-to-br hover:from-purple-800 hover:to-red-700 hover:text-white dark:border:white dark:hover:bg-white dark hover:text-black">
                        
                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center mb-6 
                                          bg-gray-100 group-hover:bg-white transition-all duration-700">
                             <img
                                 className="h-8 w-8 sm:h-10 sm:w-10 opacity-70 group-hover:opacity-100"
                                 src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKcAAACUCAMAAADBJsndAAAAZlBMVEX///8AAAD5+fmCgoKFhYXi4uJ9fX3z8/PLy8ufn5/l5eWwsLDr6+v29vbDw8NWVlZfX1/T09M6OjofHx+8vLxKSkpmZmaOjo6pqalycnIuLi4LCwuWlpZsbGzZ2dkVFRUnJydCQkLiErirAAAEP0lEQVR4nO2Z6ZKzKhCGEzdUVNz39f5v8oDRBBFn1DjJd6r6qZofkWVem+6mwdsNAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIB/AGS3QWBSglZ30LfVSHGDXCv8ZCj7qOuiMhyIXxhZbjrfFsaBgmyo7nKqiGSm/Q/YFnl1uKHxRVLH7Xdl5v6WJQXCxvqaDyhxt9DSlWFC0sIwHkZMyRD2/GuQ+CtSg5TXSFTL0ydHJOyJSV/EaWNLJdGzV2l9fv1x+VKZxi1vqtGg8fSDiW2eZg0N/aMq9Zcxh9wVGmv2OFs8CtJnuKUfVOo919LHyrp1bBAeOrk/j8k+pNTV5nWsclluDEYzrx4jc16EMJaMupygnw1TyAO4ZW2R6A3j0Fmp8eeh32azysja6KIzX+xsaRtOHoMT8+8kUkz1GQ+Rt9XJYVqqQN5oq1Mmq9eOfQmu7Rlcxizl9mKghnXAW81zEIbbM5xGj+umv/PECqIoD4TeGuuw5RXUS6e1Ly9ee2T564ooIQz/QeqnaUMpHoy+QeKxErXRen3R5Dz99rscRyeixFN0fUIaQ9NqK8feq8bqEi0PbEeWHA6hWJeo/IWhqLFpvxNYH5E50id+5p0tqe2PyZxIsH7GrMbvM19NpW0m5k304fM6aWz5R3dV/A2ZjPyYzvpbOu/1EZlu8TWd9yM1qpOIo/vEsDwPa/7vp+FdJKkWe3FdJJ3YItbZP+osl2O7LJgTXJsP76v08RwwKBYzS3jgyGcvd3WyGOpo78rEfFZXzF5o3a9T58dVo2s7QZ5ptTcmY3HmYxBW1iE9zrQMt0yxuzRp9qO0TZ0Vq22cevLYXmNlsPmGlliZsyb1m+jUeB5WF0Gb/HsrrVOnvlouriK1LvPPaRgKzZsZFj09lIb40S/Yne07nsFbFFia7n4SeOJVlwcgOVC0XuNH+cp/TSfdcXXRHumm40f0UjXtTxDgkznJjOaOTuNO1EU/lnK37qni6jVhAAxVxP/dn+pdOLN3rjeVK7Yd6EVrtIaMFuVA6obMMpCXeoN9Qun78O8Z0GSFgLax8Qid1HVvy/iwaTmX7WF7iJPwSVif8M50ujURoJOVndNKNTfbapXJDTz8K9+clZ5jGFDSny/6fdVInlSDz6955HpkfCXUvczT/oPNUKb1H55EKdM5xvnsLVpXXfUwDp0pp83aTxV9Jl3DeS7pjlyXYIH7qq/I4qmj2x4XBoaoq+xPQBIxAnngJ1Wmo40RFfvDYOV4jsesKdT0v24KVM9yEWmyClQxTj/MXJMG65jh0iBHff32mia75cLea+L15zVVpcPCQuQUSQ/T4fcAC0UObty/DJvRFKHVvfwxYFoXNdffLNrf04QWXrJirFLOrrMlQPPKIpjK/5IOFk01Km8s/KSEP4/jCWVuMcfBHnxQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPhf8x8ObDo6yQsMUAAAAABJRU5ErkJggg=="
                                 alt="Transformation Advising Icon"
                             />
                        </div>
                        <h3 className="font-extrabold text-xl sm:text-2xl mb-3 text-gray-900 group-hover:text-white transition-colors duration-700 text-center dark:text-white">
                            Transformation Advising
                            
                        </h3>
                        <p className="text-center text-gray-500 text-sm group-hover:text-gray-200 dark:text-white">
                            Car service is essential to maintaining the performance and longevity of your vehicle. From oil changes Car service
                        </p>
                    </div>
                    <div className="group flex flex-col items-center p-6 sm:p-8 w-full sm:w-[300px] h-[350px] rounded-2xl border-2 border-gray-100 shadow-lg 
                                  transition-all duration-700 cursor-pointer justify-start
                                  hover:bg-gray-900 hover:bg-gradient-to-br hover:from-purple-800 hover:to-red-700 hover:text-white">
                        
                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center mb-6 
                                          bg-gray-100 group-hover:bg-white transition-all duration-700">
                             <img
                                 className="h-8 w-8 sm:h-10 sm:w-10 opacity-70 group-hover:opacity-100"
                                 src="data:image/png;base64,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"
                                 alt="Easy Drive Maintenance Icon"
                             />
                        </div>
                        <h3 className="font-extrabold text-xl sm:text-2xl mb-3 text-gray-900 group-hover:text-white transition-colors duration-700 text-center dark:text-white">
                            Easy Drive Maintenance
                        </h3>
                        <p className="text-center text-gray-500 text-sm group-hover:text-gray-200 dark:text-white">
                            Car service is essential to maintaining the performance and longevity of your vehicle. From oil changes Car service
                        </p>
                    </div>

                    
                    <div className="group flex flex-col items-center p-6 sm:p-8 w-full sm:w-[300px] h-[350px] rounded-2xl border-2 border-gray-100 shadow-lg 
                                  transition-all duration-700 cursor-pointer justify-start
                                  hover:bg-gray-900 hover:bg-gradient-to-br hover:from-purple-800 hover:to-red-700 hover:text-white">
                        
                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center mb-6 
                                          bg-gray-100 group-hover:bg-white transition-all duration-700">
                             <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10 opacity-70 group-hover:opacity-100 text-gray-800 group-hover:text-red-600 transition-colors duration-700">
                                 <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-1.6-1.6a1 1 0 0 0-1.4 0l-3.77 3.77a6 6 0 0 1-7.94-7.94l3.77-3.77a1 1 0 0 0 0-1.4l-1.6-1.6a6 6 0 0 1 7.94-7.94l3.77 3.77a1 1 0 0 0 0 1.4z"></path>
                             </svg>
                        </div>
                        <h3 className="font-extrabold text-xl sm:text-2xl mb-3 text-gray-900 group-hover:text-white transition-colors duration-700 text-center dark:text-white">
                            Elite Auto Services
                        </h3>
                        <p className="text-center text-gray-500 text-sm group-hover:text-gray-200 dark:text-white">
                            Car service is essential to maintaining the performance and longevity of your vehicle. From oil changes Car service
                        </p>
                    </div>

                </div>
            </div> 
            <div className="flex flex-col items-center w-full bg-gray-50 px-6 sm:px-10 md:mx-auto mt-20 md:mt-[200px] mb-20 md:mb-[200px]
            md:max-w-[calc(100%-160px)] xl:max-w-[1400px] rounded-[50px] shadow-2xl p-8 sm:p-12 md:p-16 dark:bg-black dark:text-white">
                <div className="flex flex-col md:flex-row w-full justify-between items-center gap-10 md:gap-16">
                    <div className="flex flex-col w-full md:w-1/2 order-2 md:order-1">
                        <div className="text-red-600 font-bold text-base sm:text-lg mb-4 tracking-widest">
                            ABOUT US
                        </div>
                        <h2 className="font-extrabold text-3xl sm:text-4xl dark:text-white-900 mb-8 leading-snug">
                            Fast and Reliable Car Care <br /> Your Car Our Priority
                        </h2>
                        <p className=" dark:text-white-600 text-base sm:text-lg mb-8">
                            Car service is essential to maintaining the performance and longevity of your vehicle. From oil changes to major repairs, we ensure your safety and vehicle's optimal function.
                        </p>

                        
                        <div className="space-y-4 mb-10">
                            <div className="flex items-start mb-3">
                                <span className="dark:text-red-600 text-xl mr-2 font-bold leading-none">»</span>
                                <span className="dark:text-white-700 font-semibold text-base">Fast and Reliable Car Care Your Car Our Priority</span>
                            </div>
                            <div className="flex items-start mb-3">
                                <span className=" dark:text-red-600 text-xl mr-2 font-bold leading-none">»</span>
                                <span className="dark:text-white-700 font-semibold text-base">Free with Our Services Care for Your Car</span>
                            </div>
                            <div className="flex items-start mb-3">
                                <span className="dark:text-red-600 text-xl mr-2 font-bold leading-none">»</span>
                                <span className="dark:text-white-700 font-semibold text-base">Top-notch Care for Vehicle Your Vehicle</span>
                            </div>
                            <div className="flex items-start mb-3">
                                <span className="dark:text-red-600 text-xl mr-2 font-bold leading-none">»</span>
                                <span className="dark:text-white-700 font-semibold text-base">Expert Service for Your Vehicle Drive Stress</span>
                            </div>
                            <div className="flex items-start mb-3">
                                <span className="dark:text-red-600 text-xl mr-2 font-bold leading-none">»</span>
                                <span className="text-white-700 font-semibold text-base">Your Trusted Car Service Provider Keeping</span>
                            </div>
                        </div>
                        
                        
                        <div className="py-3 px-6 sm:py-4 sm:px-8 self-start font-bold text-base sm:text-xl rounded-full border-2 border-red-600 text-white bg-red-600
                                          hover:bg-red-700 transition duration-300 cursor-pointer">
                            LEARN MORE
                        </div>
                    </div>

                    
               
                    <div className="w-full md:w-1/2 relative order-1 md:order-2 mb-10 md:mb-0">
                        <img
                            className="rounded-3xl shadow-2xl w-full max-h-[600px] object-cover"
                            src="https://themehealer.com/php-template/crank-php/assets/images/resources/main-slider-img-2.jpg"
                            alt="Car repair in garage"
                        />
                        
                        <div className="absolute bottom-[20px] right-[20px] w-56 sm:w-64 h-auto bg-red-600 rounded-lg p-4 sm:p-6 text-white shadow-xl">
                            <h4 className="font-extrabold text-xl sm:text-2xl mb-1">Auto Mechanic Shop</h4>
                            <p className="text-xs">Car service is essential for maintaining the performance and longevity Car service is essential maintaining.</p>
                        </div>
                    </div>
                </div>
            </div>

         
            <div className="flex flex-col items-center w-full min-h-[150px] dark:bg-black px-4 md:px-0 mx-auto my-10 md:my-[100px]
            md:max-w-[calc(100%-160px)] xl:max-w-[1400px] rounded-[50px] p-4 md:p-8">
                <div className="dark:bg-black w-full max-w-[1200px] h-auto md:h-[150px] rounded-3xl
                    flex flex-wrap items-center justify-center md:justify-around gap-4 md:space-x-10 p-6 shadow-xl shadow-black/20">

                    <img
                        className="h-6 sm:h-8 opacity-70 hover:opacity-100 transition duration-300 cursor-pointer"
                        src="https://placehold.co/120x40/000000/ffffff?text=slack"
                        alt="slack logo"
                    />
                    <img
                        className="h-6 sm:h-8 opacity-70 hover:opacity-100 transition duration-300 cursor-pointer"
                        src="https://placehold.co/140x40/000000/ffffff?text=Dropbox"
                        alt="Dropbox logo"
                    />
                    <img
                        className="h-6 sm:h-8 opacity-70 hover:opacity-100 transition duration-300 cursor-pointer"
                        src="https://placehold.co/150x40/000000/ffffff?text=Spotify"
                        alt="Spotify logo"
                    />
                    <img
                        className="h-6 sm:h-8 opacity-70 hover:opacity-100 transition duration-300 cursor-pointer"
                        src="https://placehold.co/150x40/000000/ffffff?text=GIZMODO"
                        alt="GIZMODO logo"
                    />
                    <img
                        className="h-6 sm:h-8 opacity-70 hover:opacity-100 transition duration-300 cursor-pointer"
                        src="https://placehold.co/150x40/000000/ffffff?text=coinbase"
                        alt="Coinbase logo"
                    />
                </div>
            </div>

        </div>
    );
}