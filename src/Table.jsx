export function Table({data,setData}){

    function deleteLink(id){
       setData(data.filter(item => item.id !== id))
    }
  function ensureAbsoluteUrl (url) {
    if (!url) return "#";
    return url.startsWith("http") ? url : `https://${url}`;
    }
    return(
        <table>
            <tr>
                <th>Name</th>
                <th>URL</th>
                <th>Remove</th>    
            </tr>
            {data.map((link,idx)=>{
                return <tr key={idx + link.url + link.name} >
                    <td>{link.name}</td>
                    <td><a target="_blank" href={ensureAbsoluteUrl(link.url)}>{link.url}</a></td>
                    <td>
                        <button onClick={()=>{
                            deleteLink(link.id)
                        }}>
                             Delete
                        </button>
                        </td>
                </tr>
            })}
        </table>
    )
}