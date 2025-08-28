import useSWR from 'swr'
const fetcher = (url:string)=>fetch(url).then(r=>r.json())
export default function Courses(){
  const {data,error} = useSWR('/api/courses', fetcher)
  if(error) return <div>Error loading courses</div>
  if(!data) return <div>Loading...</div>
  return (
    <main className="p-6">
      <h2 className="text-xl font-bold mb-2">Courses</h2>
      <ul className="list-disc pl-5">
        {data.courses.map((c:any)=>(
          <li key={c.id} className="mb-2">
            <h3 className="font-semibold">{c.title}</h3>
            <p>{c.description}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
