import { extraImg, projectImg } from '../../data/images'

export default function BeforeAfter() {
  const before = extraImg(1)
  const after = projectImg(1)

  return (
    <section className="section-padding bg-stone">
      <div className="container-luxury">
        <h2 className="font-display text-3xl text-charcoal text-center mb-12">Before & After</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-xs tracking-widest uppercase text-gold mb-3">Before</p>
            <img src={before} alt="Before renovation" className="w-full rounded-lg" />
          </div>
          <div>
            <p className="text-xs tracking-widest uppercase text-gold mb-3">After</p>
            <img src={after} alt="After renovation" className="w-full rounded-lg" />
          </div>
        </div>
      </div>
    </section>
  )
}
