import Card from "./components/card"

const App = () => {
    return (
        <div className="parent">

            < Card user="Aman" age="18" img="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxzZWFyY2h8OHx8dGVjaHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600" />
            < Card user="Karan" age="20" img="https://images.unsplash.com/photo-1579567761406-4684ee0c75b6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHRlY2h8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600" />
            <Card user="jaya" />

        </div>
    )
}

export default App
