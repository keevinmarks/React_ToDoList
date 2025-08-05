"use client"
import { allowedNodeEnvironmentFlags } from "process";
import { ChangeEvent, useState } from "react";

import { TodoItem } from "@/Components/TodoItem";
import { PropsItem } from "@/Types/Types";
let id = 0;
const Page = () => {

  /*const [inputName, setInputName] = useState("");

  const HandleButton = () => {
    alert(inputName);
  }

  return(
    <div className="flex flex-col gap-3 justify-center items-center h-screen w-screen">
      <button onClick={HandleButton} className="p-3 bg-sky-600 rounded-xl cursor-pointer">Mostrar value do input</button>
      <div>Seu nome é {inputName}</div>
      <input type="text" onChange={e => setInputName(e.target.value)} value={inputName} className="text-black p-3 border-2 bg-white rounded-xl"/>
    </div>
  )

  const [count, setCount] = useState(0);
  const HandleButton = () => {
    setCount(c => c + 2);
    //Pegar o valor atualizado que está na fila de espera
    setCount(c => c + 2);
    setCount(c => c + 2);
  }
  
  return (
    <div className="flex flex-col gap-3 justify-center items-center h-screen w-screen">
      <button onClick={HandleButton} className="p-3 bg-sky-600 rounded-xl cursor-pointer">Somar 2</button>
      <div>Contagem {count}</div>
       
    </div>
  )

  type Person = {
    name?:string;
    lastName?:string;
  }
  const [fullName, setFullName] = useState<Person>({name: "", lastName: ""});
  const changeName = (e: ChangeEvent<HTMLInputElement>) => {
    //...objeto: Clona um objeto e permite alterar uma propriedade específica.
    setFullName({...fullName, name: e.target.value});
  }
  const changeLastName = (e: ChangeEvent<HTMLInputElement>) => {
    //...objeto: Clona um objeto e permite alterar uma propriedade específica.
    setFullName({...fullName, lastName: e.target.value});
  }
  const clearLastName = () => {
    setFullName({...fullName, lastName: ""});
  }
  return (
    <div className="flex flex-col gap-3 justify-center items-center h-screen w-screen">
      <input value={fullName.name} onChange={changeName} type="text" className="text-black border-2 bg-white rounded-md placeholder:Nome" />
      <input value={fullName.lastName} onChange={changeLastName} type="text" className="text-black border-2 bg-white rounded-md placeholder:Sobrenome"/>
      <button className="bg-sky-500 " onClick={clearLastName}>Limpar último nome</button>
      <div>Meu nome completo é {fullName.name} {fullName.lastName}</div>
       
    </div>
  )

  const [listItems, setListItems] = useState([<li key={Date.now()}></li>]);
  const [newTask, setNewTask] = useState("");

  const addNewTask = () => {
    const newArray = [...listItems, <li key={Date.now()}>{newTask}</li>];
    console.log(newArray);
    setListItems(newArray);
    setNewTask("");
  }

  return(
    <div className="w-screen flex items-center justify-center">
      <div className="">
        <h1 className="text-center text-4xl">Lista de tarefas</h1>
        <div className="flex px-3 py-4 bg-gray-600 rounded-t-md gap-4">
          <input onChange={e => {setNewTask(e.target.value)}} value={newTask} type="text" className="bg-gray-400 rounded-sm text-black placeholder:text-gray-700 px-1" placeholder="Nova tarefa" />
          <button onClick={addNewTask} className="p-2 bg-gray-800 text-white rounded-md cursor-pointer">Adicionar</button>
        </div>
        <ul className="min-h-5 bg-gray-500 rounded-b-md text-white p-2">
          {listItems}
        </ul>
      </div>
    </div>
 )*/



  const  [newTask, setNewTask] = useState("");
  
  const addNewTask = () => {
    if(newTask.trim() === ""){return}
    setList([...list, {id: id, label: newTask, checked: false, deleteItem, newChecked}]);
    setNewTask("");
    id+=1;
  }
  const deleteItem = (id:number) => {
    setList(list.filter(item => item.id !== id ));
    console.log(list);
  
  }

  const newChecked = (id:number) => {
    const newArray = [...list];
    for(const item of newArray){
      if(item.id === id){
        item.checked = !item.checked
        break;
      }
    }
    setList(newArray);
  }

  const [list, setList] = useState<PropsItem[]>([]);
  return(
    <div>
      <div className="w-full flex items-center justify-center overflow-x-hidden">
        <div className="">
          <h1 className="text-center text-4xl">Lista de tarefas</h1>
          <div className="flex px-3 py-4 bg-gray-600 rounded-t-md gap-4">
            <input value={newTask} onChange={e => setNewTask(e.target.value)} type="text" className="bg-gray-400 rounded-sm text-black placeholder:text-gray-700 px-1" placeholder="Nova tarefa" />
            <button onClick={addNewTask} className="p-2 bg-gray-800 text-white rounded-md cursor-pointer">Adicionar</button>
          </div>
          
          <ul className="min-h-5 bg-gray-500 rounded-b-md text-white p-2">
            {list.map(item => <TodoItem key={item.id} id={item.id} label={item.label} checked={item.checked} deleteItem={deleteItem} newChecked={newChecked}/>)}  
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Page;