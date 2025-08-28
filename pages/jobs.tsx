import useSWR from 'swr'
const fetcher = (url:string)=>fetch(url).then(r=>r.json())
export default function Jobs(){
  const {data,error}=useSWR('/api/jobs',fetcher)
  if(error) return <div>Error loading jobs</div>
  if(!data) return <div>Loading...</div>
  return (
    <main className="p-6">
      <h2 className="text-xl font-bold mb-2">Jobs</h2>
      <ul className="list-disc pl-5">
        {data.jobs.map((j:any)=>(
          <li key={j.id} className="mb-2">
            <strong>{j.title}</strong> - {j.company} ({j.location}, {j.type})
            <p>{j.description}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
