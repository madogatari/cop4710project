import { Button, Navbar } from "react-bootstrap";
import { User } from "../models/user";
import * as NotesApi from "../network/notes_api";

interface NavBarLoggedInViewProps {
    user: User,
    onLogoutSuccessful: () => void,
}

const NavBarLoggedInView = ({ user, onLogoutSuccessful }: NavBarLoggedInViewProps) => {

    async function logout() {
        try {
            await NotesApi.logout();
            onLogoutSuccessful();
        } catch (error) {
            console.error(error);
            alert(error);
        }
    }

    return (
        <>
            <Navbar.Text className="me-2">
                <b>Signed in as: </b> 
                <span style={{ color:`#fff` }}>{user.username}</span>
            </Navbar.Text>

            <Navbar.Text className="me-2">
                <b>School: </b>
                <span style={{ color: `#fff` }}>{user.school}</span>
            </Navbar.Text>

            <Button onClick={logout}>Log Out</Button>
        </>
    );
}

export default NavBarLoggedInView;