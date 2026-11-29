"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icon";
import { programs, type ProgramItem } from "@/lib/content";

/**
 * Interactive 8-program grid with a native modal `<dialog>` displaying SMART criteria.
 */
export function ProgramGrid() {
  const [selected, setSelected] = useState<ProgramItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = outside(event);
    };
    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && outside(event)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  function openProgram(program: ProgramItem) {
    setSelected(program);
    dialogRef.current?.showModal();
  }

  return (
    <>
      <div className="prog">
        {programs.map((program) => (
          <button
            key={program.title}
            type="button"
            className="card prog-card"
            onClick={() => openProgram(program)}
          >
            <div className="t">
              <span className="ic">
                <Icon name={program.icon} size={22} />
              </span>
              <div>
                <strong className="prog-title">{program.title}</strong>
                <span className="prog-meta">
                  {program.owner} · {program.timeline}
                </span>
                <p>{program.summary}</p>
              </div>
            </div>
            <em>
              <span>Detail</span>
              <Icon name="arrow-right" size={14} />
            </em>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="prog-dialog"
        aria-labelledby="prog-dialog-title"
        onClose={() => {
          if (dialogRef.current) dialogRef.current.returnValue = "";
          setSelected(null);
        }}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {selected ? (
          <div className="prog-dialog-body">
            <form method="dialog" className="prog-dialog-head">
              <div className="prog-dialog-title">
                <span className="ic">
                  <Icon name={selected.icon} size={24} />
                </span>
                <div>
                  <span className="prog-dialog-meta">
                    {selected.owner} · {selected.timeline}
                  </span>
                  <h1 id="prog-dialog-title">{selected.title}</h1>
                </div>
              </div>
              <button
                type="submit"
                className="prog-dialog-x"
                aria-label="Tutup detail program"
                autoFocus
              >
                <Icon name="x" size={18} />
              </button>
            </form>

            <dl className="smart-list">
              <div>
                <dt>Specific</dt>
                <dd>{selected.specific}</dd>
              </div>
              <div>
                <dt>Measurable</dt>
                <dd>
                  <ul>
                    {selected.measurable.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt>Achievable</dt>
                <dd>{selected.achievable}</dd>
              </div>
              <div>
                <dt>Relevant</dt>
                <dd>{selected.relevant}</dd>
              </div>
              <div>
                <dt>Time Bound</dt>
                <dd>{selected.timeBound}</dd>
              </div>
            </dl>

            <form method="dialog" className="prog-dialog-foot">
              <button type="submit" className="btn btn-n">
                Tutup
              </button>
            </form>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
