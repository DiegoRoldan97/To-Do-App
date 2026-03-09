import { useState, useEffect, } from "react";

import HeaderApp from "./components/layout/HeaderApp";
import FilterButton from "./components/common/FilterButton";
import StatsTodo from "./components/layout/StatsTodo";
import ClearButton from "./components/common/ClearButton";
import ControlSection from "./components/sections/ControlSection";

import './App.css';


function App() {
    const [todos, setTodos] = useState([])
    const [showError, setShowError] = useState(false)
    const [filter, setFilter] = useState('all')
    

    useEffect(() => {
        console.log('useEffect [] - Cargando datos de sessionStorage....')


        try {
            const savedTodos = sessionStorage.getItem('modern-todos')
            console.log('Datos recuperados de sessionStorage:', savedTodos)


            if (savedTodos) {
                const parsedTodos = JSON.parse(savedTodos)
                console.log('Todos parseados correctamente:', parsedTodos)
                setTodos(parsedTodos)
                console.log('Estado "todos" actualizado con datos de sessionStroage')
            } else {
                console.log('No se encontraron datos guardados en sessionStorage')
            }


        } catch (error) {
            console.error('Error critico al cargar desde sessionStorage:', error)
            console.error('Detalles del error:', {
                name: error.name,
                message: error.message,
                stack: error.stack
            })
        }
    }, [])




    useEffect(() => {
        console.log('useEffect [todos] - Guardando en sessionStorage...', {
            todosCount: todos.length,
            todos: todos
        })



        try {
            if (todos.length > 0) {
                sessionStorage.setItem('modern-todos', JSON.stringify(todos))
                console.log('Todos guardados exitosamente en sessionStorage')
            } else {
                console.log('Lista de todos vacia, limpiando sessionStorage')
                sessionStorage.removeItem('modern-todos')
            }
        } catch (error) {
            console.error('Error critico al guardar en sessionStorage:', error)
            console.error('Detalles del error:', {
                name: error.name,
                message: error.message,
                data: todos
            })
        }
    }, [todos])



    useEffect(() => {
        console.log('useEffect [showError] - Estado showError:', showError)


        if (showError) {
            console.log('Configurando timeout para ocultar error en 3 segundos')
            const timer = setTimeout(() => {
                console.log('Timeout ejecutado - Ocultando error')
                setShowError(false)
            }, 3000)

            return () => {
                console.log('Cleanup: limpiando timeout del error')
                clearTimeout(timer)
            }
        }
    }, [showError])



    const handleToggleComplete = (id) => {
        console.log('handleToggleComplete llamado - ID:', id)
        const todoToUpdate = todos.find(todo => todo.id === id)
        console.log('Tarea antes del cambia:', todoToUpdate)



        try {
            const updatedTodos = todos.map(todo =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo)
            setTodos(updatedTodos)

            console.log('Tarea actualizada - Nuevo estado:', !todoToUpdate.completed ? 'completada' : 'pendiente')



        } catch (error) {
            console.error('Error en handleToggleComplete:', error)
            console.error('Detalles', { id, todos })
        }
    }


    const handleDeleteTodo = (id) => {
        console.log('handleDeleteTodo llamado - ID a eliminar', id)
        const todoToDelete = todos.find(todo => todo.id === id)
        console.log('Tarea a eliminar:', todoToDelete)
        console.log('Total de tareas antes:', todos.length)





        try {
            const updatedTodos = todos.filter(todo => todo.id !== id)
            setTodos(updatedTodos)
            console.log('Tarea eliminada - Total de tareas despues:', updatedTodos.length)

        } catch (error) {
            console.error('Error en handleDeleteTodo:', error)
            console.error('Detalles:', { id, todos })
        }
    }



    const handleClearCompleted = () => {
        const completedTodos = todos.filter(todo => todo.completed)
        console.log('handleClearCompleted llamado - Tarea completadas a eliminar:', completedTodos)
        console.log('Total antes de limpiar:', todos.length)



        try {
            const updatedTodos = todos.filter(todo => !todo.completed)
            setTodos(updatedTodos)
            console.log('Tareas completadas eliminadas - Total despues:', updatedTodos.length)
        } catch (error) {
            console.error('Error en handleClearCompleted:', error)
            console.error('Detalles:', { completedTodos, todos })
        }
    }



    const handleClearAll = () => {
        console.log('handleClearAll llamado - Limpiando todas las tareas')

        try {
            setTodos([])
            sessionStorage.removeItem('modern-todos')
            console.log('Todas las tareas eliminadas y sessionStorage limpiado')
        } catch (error) {
            console.error('Error en handleClearAll:', error)
        }
    }



    const filteredTodos = todos.filter(todo => {
        if (filter === 'completed') return todo.completed
        if (filter === 'active') return !todo.completed
        return true
    })



    console.log('filteredTodos calculado:', {
        filter,
        totalTodos: todos.length,
        filteredCount: filteredTodos.length,
        filteredTodos
    })



    const completedCount = todos.filter(todo => todo.completed).length
    const activeCount = todos.length - completedCount



    console.log('Estadisticas calculadas:', {
        total: todos.length,
        completed: completedCount,
        active: activeCount,
    })



    return (

        <div className="app">

            <HeaderApp />

            <main className="app-main">

                <ControlSection />



                <section className="controls-section">
                    <StatsTodo
                        stats={[
                            { value: todos.length, label: "Total" },
                            { value: activeCount, label: "Pedientes" },
                            { value: completedCount, label: "Completadas" }
                        ]}
                    />

                    <div className="filters">
                        <FilterButton
                            label="Todas"
                            value="all"
                            currentFilter={filter}
                            setFilter={setFilter}
                        />

                        <FilterButton
                            label="Pendientes"
                            value="active"
                            currentFilter={filter}
                            setFilter={setFilter}
                        />

                        <FilterButton
                            label="Completadas"
                            value="completed"
                            currentFilter={filter}
                            setFilter={setFilter}
                        />
                    </div>


                    <div className="clear-actions">

                        {completedCount > 0 && (
                            <ClearButton
                                label="Limpiar completadas"
                                style="clear-completed"
                                onClick={handleClearCompleted}
                            />
                        )}

                        {todos.length > 0 && (
                            <ClearButton
                                label="Limpiar todo"
                                style="clear-all"
                                onClick={handleClearAll}
                            />
                        )}
                    </div>
                </section>



                <section className="todo-list-section">


                    {filteredTodos.length > 0 ? (
                        <div className="todo-list">
                            {filteredTodos.map(todo => (

                                <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>


                                    <div className="todo-content">


                                        <div className="checkbox-container">

                                            <input
                                                type="checkbox"
                                                checked={todo.completed}
                                                onChange={() => handleToggleComplete(todo.id)}
                                                className="todo-checkbox" />

                                            <span className="checkmark"></span>


                                        </div>


                                        <span className="todo-text">{todo.text}</span>


                                    </div>



                                    <button
                                        onClick={() => handleDeleteTodo(todo.id)}
                                        className="delete-button"
                                        aria-label="Eliminar tarea"
                                    >

                                        <span className="trash-icon">🗑️</span>
                                    </button>


                                </div>
                            ))}
                        </div>



                    ) : (

                        <div className="empty-state">

                            <div className="empty-icon">📝</div>
                            <h3>No hay tareas</h3>
                            <p>
                                {filter === 'completed'
                                    ? 'No hay tareas completadas'
                                    : filter === 'active'
                                        ? '¡Genial! No hay tareas pendientes'
                                        : 'Comienza agregando una nueva tarea'}
                            </p>
                        </div>
                    )}
                </section>
            </main>



            {showError && (

                <div className="error-popup">

                    <div className="error-content">

                        <span className="error-icon">⚠️</span>
                        <div>
                            <h4>Oops!</h4>
                            <p>La tarea no puede estar vacia</p>
                        </div>
                        <button onClick={() => {
                            console.log('Error cerrado manualmente')
                            setShowError(false)
                        }}
                            className="error-close">
                            ×
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
export default App