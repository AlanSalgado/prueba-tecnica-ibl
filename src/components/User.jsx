import { Mail, Globe } from 'lucide-react';

/**
 * Componente para renderizar nombre, foto, correo y país de un usario
 * @param {Object} props.user - Usuario a mostrar 
 * @returns 
 */
function User({user}){
    return (
        <div>
            {/* Foto y nombre */}
            <img src={user.picture.large} alt="profile-photo" className="w-24 h-24 sm:w-28 sm:h-28 rounded-full mx-auto mb-4 object-cover shadow-md"/>
            <h2 className="text-lg sm:text-xl font-semibold mb-3 text-gray-800">{user.name.title} {user.name.first} {user.name.last}</h2>
            
            {/* Correo y país */}
            <div className="space-y-3">
                <div className="flex items-center gap-3 bg-gray-50 hover:bg-gray-100 rounded-xl p-3">
                    <Mail className="w-5 h-5 text-gray-500" />
                    <div className="flex-1">
                        <p className="text-gray-500 text-sm">Correo</p>
                        <p className="text-gray-800 break-all text-sm sm:text-base">{user.email}</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 bg-gray-50 hover:bg-gray-100 rounded-xl p-3">
                    <Globe className="w-5 h-5 text-gray-500" />
                    <div className="flex-1">
                        <p className="text-gray-500 text-sm">País</p>
                        <p className="text-gray-800 text-sm sm:text-base">{user.location.country}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default User;