import React from 'react'

const page = () => {
  return (
    <div>
        <figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/pic.jpeg" alt="" width="384" height="512"/><section className="bg-gray-50 py-16">
  <div className="max-w-7xl mx-auto px-6 text-center">
    <h2 className="text-3xl font-bold text-gray-800 mb-6">
      Importance of Generative AI Tools
    </h2>

    <p className="text-gray-600 max-w-3xl mx-auto mb-12">
      Generative AI tools help create text, images, code, audio, and videos automatically.
      They save time, increase creativity, and improve productivity across industries.
    </p>

    <div className="grid md:grid-cols-3 gap-8">
      <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
        <h3 className="text-xl font-semibold mb-2">Time Saving</h3>
        <p className="text-gray-600">
          Generative AI produces content quickly, reducing manual effort and workload.
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
        <h3 className="text-xl font-semibold mb-2">Creativity Boost</h3>
        <p className="text-gray-600">
          AI helps generate ideas, designs, and content that inspire creativity.
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
        <h3 className="text-xl font-semibold mb-2">Productivity</h3>
        <p className="text-gray-600">
          Businesses use generative AI to automate tasks and work more efficiently.
        </p>
      </div>
    </div>
  </div>
</section>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        
        the best revenge is no revenge , alwayas be positive and commited
        always be obident to blessings of almighty allah 
        
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        hafiz sajid syed
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff Engineer, 
      </div>
    </figcaption>
  </div>
</figure>
    </div>
  )
}

export default page