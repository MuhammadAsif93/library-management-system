import { Link, Route, Routes } from 'react-router-dom';
import  Header  from './componants/Header';
import AdminLogin from './pages/AdminLogin';
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import AdminDashboard from './pages/AdminDashboard';
import AddCategory from './pages/AddCategory';
import ManageCategories from './pages/ManageCategories';
import AddAuthor from './pages/AddAuthor';
import ManageAuthors from './pages/ManageAuthors';
import AddBook from './pages/AddBook';
import ManageBook from './pages/ManageBooks';
import AdminChangePassword from './pages/AdminChangePassword';
import UserSignup from './pages/UserSignup';
import UserLogin from './pages/UserLogin';
import StudentDashboard from './pages/StudentDashboard';
import StudentsBook from './pages/StudentsBook';
import StudentProfile from './pages/StudentProfile';
import StudentChangePassword from './pages/StudentChangePassword';
import ManagesStudent from './pages/ManagesStudent';
import IssueBook from './pages/IssueBook';
import ManageIssuedBooks from "./pages/ManageIssuedBooks";
import IssuedBookDetail from './pages/IssuedReturnDetails';
import StudentIssuedHistory from './pages/StudentIssuedHistory';
import MyIssuedBooks from './pages/MyIssuedBooks';
import Home from './pages/Home';


function App() {
 

  return (
  
    <>
           <Header/>
           <ToastContainer position='top-right' autoClose={2000} />
           <Routes> 
            <Route path='/admin/login' element={<AdminLogin/>}></Route>
            <Route path='/admin/Dashboard' element={<AdminDashboard/>}></Route>
            <Route path='/admin/category_add' element={<AddCategory/>}></Route>
            <Route path='/admin/category_manage' element={<ManageCategories/>}></Route>
            <Route path='/admin/author_add' element={<AddAuthor/>}></Route>
            <Route path='/admin/author_manage' element={<ManageAuthors/>}></Route>
            <Route path='/admin/book_add' element={<AddBook/>}></Route>
            <Route path='/admin/book_manage' element={<ManageBook/>}></Route>
            <Route path='/admin/change_password' element={<AdminChangePassword/>}></Route>
            <Route path='/user/signup' element={<UserSignup/>}></Route>
            <Route path='/user/login' element={<UserLogin/>}></Route>
            <Route path='/user/dashboard' element={<StudentDashboard/>}></Route>
            <Route path='/user/book' element={<StudentsBook/>}></Route>
            <Route path='/user/profile' element={<StudentProfile/>}></Route>
            <Route path='/user/change_password' element={<StudentChangePassword/>}></Route>
            <Route path='/admin/manage_student' element={<ManagesStudent/>}></Route>
            <Route path='/admin/issue_book' element={<IssueBook/>}></Route>
            <Route path='/admin/issued-books' element={<ManageIssuedBooks/>}></Route>
            <Route path='/admin/issued-book-detail/:id' element={<IssuedBookDetail/>}></Route>
            <Route path='/admin/students/:student_id/history' element={<StudentIssuedHistory/>}></Route>
            <Route path="/student/my-issued-books" element={<MyIssuedBooks/>}></Route>
            <Route path="/" element={<Home/>}></Route>
           </Routes>
    </>               
  )
}

export default App
