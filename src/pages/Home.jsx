import Hero from '../components/Hero'

export default function Home({ dark, zeroGravity }) {
  return (
    <main>
      <Hero dark={dark} zeroGravity={zeroGravity} />
    </main>
  )
}
