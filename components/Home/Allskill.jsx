import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useState } from "react";
import Progress from "./Progress";

export default function AllSkill({ data, translate }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="border border-amber-400/40 text-amber-400 rounded-full px-6 py-2.5 text-sm font-semibold hover:bg-amber-400/10 transition-colors duration-200"
      >
        {translate("View All Skills", "ดูทักษะทั้งหมด")}
      </button>

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={() => setIsOpen(false)}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md rounded-2xl bg-zinc-950 border border-white/[0.08] p-8 shadow-2xl">
                  <Dialog.Title
                    as="h3"
                    className=" text-lg font-semibold text-white mb-6"
                  >
                    {translate("All Skills", "ทักษะทั้งหมด")}
                  </Dialog.Title>

                  <div className="space-y-4">
                    {data.map((item) => (
                      <Progress
                        key={item.stack}
                        name={item.stack}
                        value={item.score}
                        color="#f59e0b"
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="mt-8 w-full rounded-xl border border-white/[0.08] py-2.5 text-sm font-medium text-zinc-400 hover:border-amber-400/40 hover:text-amber-400 transition-colors duration-200"
                  >
                    {translate("Close", "ปิด")}
                  </button>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
