import React, { useEffect } from "react";
import { useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { Bounce } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import Snowfall from "react-snowfall";
import "react-toastify/dist/ReactToastify.css";
import MusicPlayer from "./MusicPlayer";

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setform] = useState({
    site: "",
    username: "",
    password: "",
    id: "",
  });
  const [passwordArray, setpasswordArray] = useState([]);

  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    let passwordArray;
    if (passwords) {
      setpasswordArray(JSON.parse(passwords));
    }
  }, []);

  const showpassword = () => {
    passwordRef.current.type = "text";
    if (ref.current.src.includes("icons/hidden.png")) {
      ref.current.src = "icons/eye.png";
      passwordRef.current.type = "Password";
    } else {
      ref.current.src = "icons/hidden.png";
    }
  };

  const savepassword = (e) => {
    e.preventDefault();
    if (
      form.site.length > 2 &&
      form.password.length > 2 &&
      form.username.length > 2
    ) {
      let updatedPasswords;

      if (form.id) {
        updatedPasswords = passwordArray.map((item) =>
          item.id === form.id ? form : item
        );
        toast.success("Password updated");
      } else {
        const newPassword = { ...form, id: uuidv4() };
        updatedPasswords = [...passwordArray, newPassword];
        toast.success("Password saved securely");
      }

      setpasswordArray(updatedPasswords);
      localStorage.setItem("passwords", JSON.stringify(updatedPasswords));

      setform({ site: "", username: "", password: "", id: "" });
    } else {
      toast.error("Password not saved");
    }
  };

  const deletepassword = (id) => {
    setpasswordArray(passwordArray.filter((item) => item.id !== id));
    localStorage.setItem(
      "passwords",
      JSON.stringify(passwordArray.filter((item) => item.id !== id))
    );
    toast.success("Password deleted!", {});
  };

  const editpassword = (id) => {
    setform(passwordArray.filter((item) => item.id === id)[0]);
  };

  const handlechange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!", {});
  };

  const openinnewtab = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <Snowfall
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          zIndex: 20,
        }}
      />

      <ToastContainer
        position="bottom-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss={false}
        draggable
        pauseOnHover
        theme="Dark"
        transition={Bounce}
      />

      <MusicPlayer />

      <div className="fixed inset-0 -z-10 h-screen w-full [background:radial-gradient(125%_125%_at_50%_10%,#000_50%,#3a4aff_100%)]"></div>

      <div className="p-2 md:p-0 md:mycontainer">
        <div className="logo text-4xl font-bold text-white text-center cursor-pointer">
          <span className="text-blue-500">&lt;</span>
          My-
          <span className="text-blue-500">Pass/&gt;</span>
        </div>
        <p className="text-white text-mg text-center">
          Your Own Secure Password Manager
        </p>

        <form onSubmit={savepassword} className="mx-auto max-w-4xl">
          <div className="text-black flex flex-col p-4 gap-6 items-center">
            <input
              className="rounded-full bg-white focus:outline-none p-3 py-1 w-full"
              type="text"
              value={form.site}
              onChange={handlechange}
              name="site"
              id="url"
              placeholder="Enter Website URL"
            />
            <div className="flex flex-col md:flex-row gap-8 w-full">
              <input
                className="flex-1 rounded-full bg-white focus:outline-none p-3 py-1"
                type="text"
                value={form.username}
                onChange={handlechange}
                name="username"
                id="username"
                placeholder="Enter Username"
              />
              <div className="relative flex-1 ">
                <input
                  ref={passwordRef}
                  className="w-full rounded-full bg-white focus:outline-none p-3 py-1"
                  type="password"
                  value={form.password}
                  onChange={handlechange}
                  name="password"
                  id="password"
                  placeholder="Enter Password"
                />
                <span
                  className=" absolute right-0 top-0  px-1 py-1"
                  onClick={showpassword}
                >
                  <img
                    ref={ref}
                    className="p-0 cursor-pointer"
                    width={22}
                    src="icons/eye.png"
                    alt="eye pic"
                  />
                </span>
              </div>
            </div>
            <button
              onClick={savepassword}
              className="text-white cursor-pointer flex items-center gap-1.5 justify-center bg-blue-500 hover:bg-blue-600 rounded-full w-fit px-4 py-1"
            >
              <lord-icon
                src="https://cdn.lordicon.com/efxgwrkc.json"
                trigger="hover"
                colors="primary:#ffffff"
              ></lord-icon>
              Save password
            </button>
          </div>

          <div className="passwords">
            <h2 className="font-bold text-2xl text-white mb-5">
              Your Passwords :-{" "}
            </h2>
            {passwordArray.length === 0 && (
              <div className="text-white text-center">
                {" "}
                No passwords to show, Please add your passwords{" "}
              </div>
            )}
            {passwordArray.length != 0 && (
              <div className="border border-blue-500 rounded-lg overflow-auto">
                <table className="table-auto w-full">
                  <thead className="bg-blue-500">
                    <tr>
                      <th className="px-4 py-2">Website URL</th>
                      <th className="px-4 py-2">Username</th>
                      <th className="px-4 py-2">Password</th>
                      <th className="px-4 py-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-transparent">
                    {passwordArray.map((item, index) => {
                      return (
                        <tr key={index} className="border-b border-blue-500">
                          <td className=" text-center text-white px-4 py-2">
                            <div className="flex gap-2 justify-center align-center">
                            {item.site}
                            <span className="invert cursor-pointer">
                              <lord-icon
                                src="https://cdn.lordicon.com/iykgtsbt.json"
                                trigger="hover"
                                style={{ width: "28px", height: "28px" }}
                                onClick={() => copyText(item.site)}
                              ></lord-icon>
                            </span>
                          </div>
                          </td>

                          <td className="flex gap-2 justify-center items-center text-center text-white px-4 py-2">
                              {item.username}
                              <span className="invert cursor-pointer">
                                <lord-icon
                                  src="https://cdn.lordicon.com/iykgtsbt.json"
                                  trigger="hover"
                                  style={{ width: "28px", height: "28px" }}
                                  onClick={() => copyText(item.username)}
                                ></lord-icon>
                              </span>
                          </td>

                          <td className="text-center text-white px-4 py-2">
                            <div className="flex gap-2 justify-center align-center">
                              {"*".repeat(item.password.length)}
                              <span className="invert cursor-pointer">
                                <lord-icon
                                  src="https://cdn.lordicon.com/iykgtsbt.json"
                                  trigger="hover"
                                  style={{ width: "28px", height: "28px" }}
                                  onClick={() => copyText(item.password)}
                                ></lord-icon>
                              </span>
                            </div>
                          </td>

                          <td className="text-center pl-10 text-white">
                            <div className="invert flex justify-center items-center w-full gap-2">
                              <img
                                className="h-6 w-6 cursor-pointer"
                                src="icons/resize.png"
                                alt="open"
                                onClick={() => openinnewtab(item.site)}
                              />

                              <span
                                className="cursor-pointer"
                                onClick={() => {
                                  editpassword(item.id);
                                }}
                              >
                                <lord-icon
                                  src="https://cdn.lordicon.com/gwlusjdu.json"
                                  trigger="hover"
                                  style={{ width: "28px", height: "28px" }}
                                ></lord-icon>
                              </span>

                              <span
                                className="cursor-pointer"
                                onClick={() => {
                                  deletepassword(item.id);
                                }}
                              >
                                <lord-icon
                                  src="https://cdn.lordicon.com/oqeixref.json"
                                  trigger="hover"
                                  style={{ width: "28px", height: "28px" }}
                                ></lord-icon>
                              </span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </form>
      </div>
    </>
  );
};

export default Manager;
