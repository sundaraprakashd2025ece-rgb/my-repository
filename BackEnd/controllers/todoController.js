const Todo = require('../models/Todo')
exports.getTodo = async (req,res)=>{
    try{
       const data = await Todo.find();
       res.status(200).json(data);
    }catch(err){
          res.status(401).send(err)
    }
}
exports.getTodoById = (req,res)=>{
    res.send("Get  by IDRoute is Working !!");
}

exports.createTodo = async (req, res) => {
    try {
        const newTodo = new Todo({
            title: req.body.title,
            description: req.body.description,
            completed: req.body.completed
        });

        const savedTodo = await newTodo.save();

        res.status(201).json(savedTodo);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.editTodo = (req,res)=>{
    res.send("Put Route is Working !!");
}
exports.deleteTodo = (req,res)=>{
    res.send("delete Route is Working !!");
}