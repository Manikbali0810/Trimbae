import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import type { Page } from '../App';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

// Fix: Changed component definition to use React.FC to correctly handle the `key` prop in maps.
const StarIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

// Fix: Changed component definition to use React.FC for better type inference with children.
const FAQItem: React.FC<{question: string, children: React.ReactNode}> = ({ question, children }) => {
    const [isOpen, setIsOpen] = React.useState(false);
    return (
        <div className="border-b border-gray-200 py-6">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center text-left text-lg font-medium text-gray-800">
                <span>{question}</span>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </span>
            </button>
            {isOpen && <div className="mt-4 text-gray-600">{children}</div>}
        </div>
    );
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white">
      <Header onNavigate={() => onNavigate('login')} />

      {/* Hero Section */}
      <main className="container mx-auto px-4 pt-16 pb-24 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          AI Hairstyle Changer
        </h1>
        <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mt-2">Try Hairstyles Online Free</h2>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
          Ever wondered how you'd look with bangs? Curious about a pixie cut or going blonde? Our AI hairstyle changer lets you experiment with any style before making the commitment.
        </p>
        <div className="mt-8 flex justify-center">
          <button onClick={() => onNavigate('login')} className="bg-blue-600 text-white font-semibold py-4 px-8 rounded-lg shadow-lg hover:bg-blue-700 transform hover:-translate-y-1 transition-all duration-300">
            Upload Image & Try A Style
          </button>
        </div>
        <div className="mt-12 max-w-4xl mx-auto">
            <img src="https://storage.googleapis.com/aistudio-hosting-project-prod.appspot.com/assets/images/0a2830f3-e578-430c-87d3-059a9307b275" alt="Before and after hairstyle change" className="rounded-2xl shadow-2xl w-full"/>
        </div>
      </main>

      {/* How it works Section */}
       <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-gray-900">See Yourself with Any Hairstyle in 3 Easy Steps</h2>
                <div className="grid md:grid-cols-3 gap-12 mt-12 max-w-5xl mx-auto">
                    <div className="text-center">
                        <div className="flex items-center justify-center h-16 w-16 mx-auto bg-blue-100 text-blue-600 rounded-full font-bold text-2xl">1</div>
                        <h3 className="mt-6 text-xl font-semibold">Upload a clear photo</h3>
                        <p className="mt-2 text-gray-600">Take or upload a well-lit selfie facing the camera. The clearer your photo, the better your results will be.</p>
                    </div>
                    <div className="text-center">
                         <div className="flex items-center justify-center h-16 w-16 mx-auto bg-blue-100 text-blue-600 rounded-full font-bold text-2xl">2</div>
                        <h3 className="mt-6 text-xl font-semibold">Describe the hairstyle</h3>
                        <p className="mt-2 text-gray-600">Tell our AI what you want to see. "Shoulder-length bob with side bangs." Be as creative or specific as you like!</p>
                    </div>
                    <div className="text-center">
                        <div className="flex items-center justify-center h-16 w-16 mx-auto bg-blue-100 text-blue-600 rounded-full font-bold text-2xl">3</div>
                        <h3 className="mt-6 text-xl font-semibold">See your transformation</h3>
                        <p className="mt-2 text-gray-600">Watch as our AI shows you exactly how you'd look with your new hairstyle. Love it? Download and save it!</p>
                    </div>
                </div>
            </div>
        </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900">Loved by users worldwide</h2>
          <p className="text-center mt-2 text-gray-600">See what others have to say about our platform.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {[
                {name: 'Sophia M.', quote: 'So many AI tools out there but I always come back to Trimbae. It\'s really the one AI platform that just works.', rating: 5},
                {name: 'Daniel', quote: 'The results are still the best in the industry. Extremely simple to use. All the latest AI models.', rating: 5},
                {name: 'Lynn', quote: 'This is the easiest to use generator I have found. The interfaces are clean and everything is well explained.', rating: 5},
            ].map(t => (
                <div key={t.name} className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    <div className="flex text-yellow-400">
                        {Array(t.rating).fill(0).map((_, i) => <StarIcon key={i}/>)}
                    </div>
                    <p className="mt-4 text-gray-700">"{t.quote}"</p>
                    <p className="mt-4 font-semibold text-gray-900">- {t.name}</p>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-center text-gray-900">Frequently Asked Questions</h2>
           <div className="mt-8">
                <FAQItem question="Will the results actually look like me?">
                    <p>Yes! Our AI is designed to preserve your unique facial features while realistically rendering the new hairstyle. The quality of the result depends on your original photo, so a clear, well-lit picture will give you the most accurate transformation.</p>
                </FAQItem>
                <FAQItem question="How do I get the best results?">
                     <p>Use a high-resolution photo where you are facing forward with your hair pulled back, if possible. Good, even lighting without harsh shadows is key. Be descriptive in your text prompt to guide the AI.</p>
                </FAQItem>
                 <FAQItem question="Can I try different hair colors too?">
                    <p>Absolutely! You can specify colors in your prompt, like "long wavy hair with bright pink highlights" or "a fiery red pixie cut." Experiment and have fun with it!</p>
                </FAQItem>
                 <FAQItem question="Is this really free?">
                    <p>Yes, you can try out different hairstyles for free. We offer a guest login so you can start creating without any commitment. Advanced features may be available under premium plans in the future.</p>
                </FAQItem>
           </div>
        </div>
      </section>

       {/* Final CTA Section */}
       <section className="py-20">
            <div className="container mx-auto px-4 text-center">
                 <h2 className="text-3xl font-bold text-gray-900">See yourself with any hairstyle – completely free.</h2>
                 <p className="mt-4 text-gray-600">Curious about bangs? Thinking about going short? Upload your photo and try any haircut or color instantly.</p>
                 <div className="mt-8">
                     <button onClick={() => onNavigate('login')} className="bg-blue-600 text-white font-semibold py-4 px-8 rounded-lg shadow-lg hover:bg-blue-700 transform hover:-translate-y-1 transition-all duration-300">
                        Try hairstyles now
                    </button>
                 </div>
            </div>
       </section>

      <Footer />
    </div>
  );
};

export default HomePage;