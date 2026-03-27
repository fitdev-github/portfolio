import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { TbExternalLink, TbExternalLinkOff, TbX } from "react-icons/tb";
import Image from "next/image";
import Markdown from "react-markdown";

export default function ShowCaseDetails({ data, open, close }) {
  const contentText =
    typeof data.content === "string" ? data.content : data.content?.en;

  return (
    <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={close}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" />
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
              <Dialog.Panel className="w-full max-w-4xl max-h-[85vh] transform overflow-y-auto rounded-2xl bg-zinc-950 border border-white/[0.08] p-6 md:p-8 shadow-2xl">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <Dialog.Title
                    as="h3"
                    className=" text-xl font-semibold text-white"
                  >
                    {data.name}
                  </Dialog.Title>
                  <button
                    onClick={close}
                    className="ml-4 w-8 h-8 flex items-center justify-center rounded-full border border-white/[0.08] text-zinc-400 hover:border-amber-400/40 hover:text-amber-400 transition-all shrink-0"
                  >
                    <TbX size={16} />
                  </button>
                </div>

                {/* Thumbnail */}
                <Image
                  className="mb-4 rounded-xl border border-white/[0.06] w-full"
                  src={data.thumbnail}
                  alt={data.name}
                  width={1500}
                  height={800}
                />

                {/* Content — only if non-empty */}
                {contentText && (
                  <div className="mb-4">
                    {typeof data.content === "string" ? (
                      <Markdown className="text-sm text-zinc-400 leading-relaxed">
                        {data.content}
                      </Markdown>
                    ) : (
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {data.content.en}
                      </p>
                    )}
                  </div>
                )}

                {/* Additional images */}
                {data?.images && data.images.length > 0 && (
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {data.images.map((img) => {
                      const src = img?.url || img;
                      return (
                        <Image
                          key={src}
                          width={500}
                          height={500}
                          src={src}
                          alt={src}
                          className="rounded-xl border border-white/[0.06]"
                        />
                      );
                    })}
                  </div>
                )}

                {/* URL */}
                <div className="pt-3 border-t border-white/[0.06]">
                  {data.url ? (
                    <a
                      href={data.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 text-sm text-amber-400 hover:text-amber-300 transition-colors underline underline-offset-2"
                    >
                      <TbExternalLink size={16} />
                      {data.url.substr(data.url.indexOf("://") + 3)}
                    </a>
                  ) : (
                    <p className="flex items-center justify-center gap-2 text-sm text-zinc-500 cursor-not-allowed">
                      <TbExternalLinkOff size={16} />
                      Private project
                    </p>
                  )}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
