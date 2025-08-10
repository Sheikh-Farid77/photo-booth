
import { Link } from "react-router";
import EmailIcon from "../svg/EmailIcon";


export default function ProfileContainer({state}) {


  
  return (
    <div className="profile-container">
      <div className="flex flex-col md:flex-row mb-10">
        <div className="flex justify-items-end md:justify-start md:w-1/3 mb-6 md:mb-0 relative">
          <div className="w-24 h-24 md:w-36 md:h-36 rounded-full overflow-hidden border border-gray-300 mx-auto">
            <img
              src="./assets/users/user-1.png"
              alt="Profile picture"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="md:w-2/3">
          <div className="flex flex-col sm:flex-row items-center sm:items-start mb-4">
            <h2 className="text-xl font-normal mb-4 sm:mb-0 sm:mr-4">
          {state?.user?.name}
            </h2>
          </div>
          <div className="flex space-x-2">
            <Link
            to='/editProfile'
              href="./edit-profile.html"
              className="bg-gray-100 px-4 py-1.5 rounded-md text-sm font-medium"
            >
              Edit profile
            </Link>
          </div>

          <div className="flex justify-center sm:justify-start space-x-8 mb-4 mt-2">
            <div>
              <span className="font-semibold">{state?.posts.length}</span> posts
            </div>
          </div>

          <div className="text-sm">
            <p>{state?.user?.bio}</p>
            <p className="text-blue-900">
              <a
                target="_blank"
                className="flex items-center"
              >
                <EmailIcon />
                {state?.user?.email}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
