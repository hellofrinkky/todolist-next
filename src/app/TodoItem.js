// src/components/TodoItem.js

const TodoItem = ({ task, isCompleted }) => {
    const listItemStyle = {
      fontSize: '1.2em',
      padding: '10px 0',
      fontFamily: 'serif',
      // ใช้สไตล์เพื่อขีดฆ่าถ้างานเสร็จแล้ว
      textDecoration: isCompleted ? 'line-through' : 'none',
      color: isCompleted ? 'gray' : 'black',
    };
  
    // เนื่องจากใช้ list-style: none ใน ul จึงต้องสร้างจุดนำหน้าเอง
    const bulletPointStyle = {
      marginRight: '15px',
      // ใช้เครื่องหมายที่แตกต่างกันตามสถานะ
      content: isCompleted ? '"✅ "' : '"• "', 
    };
  
    return (
      <li style={listItemStyle}>
        {/* ใช้ span เพื่อให้สามารถใส่ bullet point/icon นำหน้าได้ */}
        <span style={bulletPointStyle}>{isCompleted ? '✅' : '•'}</span>
        {task}
      </li>
    );
  };
  
  export default TodoItem;