import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface DialogLogoutProps{
    handleLogout: () => void
}

export default function DialogLogout({handleLogout} : DialogLogoutProps){
    return <>
     <Dialog>
                      <DialogTrigger asChild>
                        <button
                          className="ml-2 text-sm text-zinc-400 hover:text-red-500 transition-colors"
                          title="Logout"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2h4a2 2 0 012 2v1" />
                          </svg>
                        </button>
                      </DialogTrigger>
                      <DialogContent className="bg-black flex flex-col items-center">
                        <DialogHeader>
                          <DialogTitle className="text-green-600 text-center">Deseja sair da sua conta?</DialogTitle>
                          <DialogDescription>
                            Você tem certeza que deseja fazer logout?
                          </DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                          <DialogClose asChild>
                            <button className="px-4 py-2 rounded bg-zinc-200 text-zinc-900 font-semibold mr-2">Cancelar</button>
                          </DialogClose>
                          <button
                            className="px-4 py-2 rounded bg-red-500 text-white font-semibold"
                            onClick={handleLogout}
                          >
                            Sair
                          </button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
    </>
}