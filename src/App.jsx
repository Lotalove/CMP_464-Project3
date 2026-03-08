import { useState } from 'react'

import './App.css'
import { Table } from './Table'
// link to video about the project: https://www.youtube.com/watch?v=ERAxFrKZUds

function App() {
  const [links, setLinks] = useState([])
  const [linkName,setName] = useState("")
  const [linkURL,setURL] = useState("")

  function addLink(e){
    e.preventDefault()
    let newLink = {id:links.length,name:linkName,url:linkURL}
    setLinks([...links,newLink])
  }

  function updateName(e){
    setName(e.target.value)
  }

  function updateURL(e){
    setURL(e.target.value)
  }
  return (
    <>
    <form>
      <h3>
        Add New Link
      </h3>
        <br></br>
        <label for="Name" > Link Name: </label>
        <input name ="Name" type='text' onChange={updateName}></input>
        <br></br>
        <label for="URL" > Link URL: </label>
        <input name ="URL" type='text' onChange={updateURL}></input>
        <br></br>
        <input type='submit' onClick={addLink}></input>     
    </form>
    <h3>My Favorite Links</h3>
   { links.length > 0 ? <Table data={links} setData={setLinks}></Table> : <p>You dont have any links saved</p>}
    </>
  )
}

export default App
