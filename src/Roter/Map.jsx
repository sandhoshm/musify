import { createBrowserRouter } from "react-router-dom"
import Register from "../pages/register"
import Home from "../pages/Home"
import Login from "../pages/Login"
import Layout from "../Navbar_Block/layout"
import Resetpassword from "../pages/Resetpassword"
import ProfileCntainer from "../UserProfile/ProfileContainer"
import Profile from "../UserProfile/SlideBar/Profile"
import AddProfile from "../UserProfile/SlideBar/AddProfile"
import ChangePassword from "../UserProfile/SlideBar/ChangePassword"
import Setting from "../UserProfile/SlideBar/Setting"
import UploadPhoto from "../UserProfile/SlideBar/UploadPhoto"
import MyAccount from "../UserProfile/SlideBar/MyAccount"
import AdminContainer from "../Admin/AdminContainer"
import CreateAlbum from "../Admin/AdminPages/CreateAlbum"
import AlubumContainer from "../AlbumLanding/AlubumContainer"
import Album from "../AlbumLanding/AlbumPages/Album"
import AlbumDetails from "../AlbumLanding/AlbumPages/AlbumDetails"


export let MyMap = createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
        children:[
            // {
            //     path:"/",
            //     element:<Home/>
            // },
            {
                path:"/login",
                element:<Login/>
            },
            {
                path:"/register",
                element:<Register/> 
            },{
                path:"/reset",
                element:<Resetpassword/> 
            },{
                path:"/profilecontainer",
                element:<ProfileCntainer/>
            }
           
        ] 
    },{
        path:"/profile",
        element:<Profile/>,
        children:[
            {
                index:true,
                element:<MyAccount/>
            },{
                path:"addprofile",
                element:<AddProfile/>
            },{
                path:"changepassword",
                element:<ChangePassword/>
            },{
                path:"uploadphoto",
                element:<UploadPhoto/>
            },{
                path:"setting",
                element:<Setting/>
            }
        ]
    },{
        path:"admin",
        element:<AdminContainer/>,
        children:[
            {
                index:true,
                element:<CreateAlbum/>
            }
        ]
    },{
        path:"/",
        element:<AlubumContainer/>,
        children:[
            {
                index:true,
                element:<Album/>

            },{
            path:"albumdetails/:title",
            element:<AlbumDetails/>
            }
        ]

    }
])