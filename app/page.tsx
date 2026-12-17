import { BlogPosts } from 'app/components/posts'

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Abitpal Gyawali
      </h1>
      <p className="mb-4">
        {`I am a Turing Scholar studying Computer Science at University of Texas at Austin. I spent my 2026 summer at Virtu Financial as a Software Developer on the Core Development Team. I enjoy research 
        and I've spent time working on / reading the following topics: Reinforcement Learning (particularly Offline Goal Conditioned RL, World Models, Representation Learning), Flow Matching / Means of efficient generation, and applications of Generative Models in Drug Discovery.`}
      </p>
      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  )
}
