'use client'; 

const todoData = [
  { id: 1, task: 'Sleep', isCompleted: false },
  { id: 2, task: 'Join React class', isCompleted: true },
  { id: 3, task: 'Do react homework', isCompleted: false },
];


const TodoItem = ({ task, isCompleted }) => {
  return (
    <li style={{ listStyleType: 'disc', margin: '15px 0' }}>
      <label style={{ fontSize: '1.5em', fontFamily: 'serif' }}>
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => {}} 
          readOnly 
          style={{
            transform: 'scale(1.5)', 
            marginRight: '15px', 
            verticalAlign: 'middle',
            accentColor: isCompleted ? 'blue' : 'inherit' 
          }}
        />
        {task}
      </label>
    </li>
  );
};


const TodoListApp = () => {
  // Styles
  const headerStyle = {
    fontSize: '3em',
    fontFamily: 'serif',
    fontWeight: 'bold',
    margin: '30px 0 50px 0',
  };

  const inputContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    border: '1px solid black', 
    width: 'fit-content', 
    marginBottom: '40px',
  };

  const inputStyle = {
    padding: '10px',
    fontSize: '1.2em',
    border: 'none',
    outline: 'none',
  };

  const buttonStyle = {
    padding: '10px 20px',
    fontSize: '1.2em',
    border: 'none',
    backgroundColor: 'lightgray', 
    cursor: 'default',
    fontFamily: 'serif',
    borderLeft: '1px solid black',
  };

  const listStyle = {
    listStyle: 'none', 
    paddingLeft: '20px', 
    margin: 0,
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      
      <h1 style={headerStyle}>
        Todo List App
      </h1>

      <div style={inputContainerStyle}>
        <input
          type="text"
          placeholder="Enter a new task.."
          style={inputStyle}
          readOnly 
        />
        <button style={buttonStyle}>
          Add
        </button>
      </div>

      <ul style={listStyle}>
        {todoData.map((item) => (
          <TodoItem
            key={item.id}
            task={item.task}
            isCompleted={item.isCompleted}
          />
        ))}
      </ul>
    </div>
  );
};

export default TodoListApp;