class Point3D {
  constructor(x, y, z) {
    Object.assign(this, { x, y, z });
  }

  rotateX(a) {
    const r = (a * Math.PI) / 180;
    const c = Math.cos(r);
    const s = Math.sin(r);
    return new Point3D(
      this.x,
      this.y * c - this.z * s,
      this.y * s + this.z * c
    );
  }

  rotateY(a) {
    const r = (a * Math.PI) / 180;
    const c = Math.cos(r);
    const s = Math.sin(r);
    return new Point3D(
      this.z * s + this.x * c,
      this.y,
      this.z * c - this.x * s
    );
  }

  rotateZ(a) {
    const r = (a * Math.PI) / 180;
    const c = Math.cos(r);
    const s = Math.sin(r);
    return new Point3D(
      this.x * c - this.y * s,
      this.x * s + this.y * c,
      this.z
    );
  }

  project(w, h, fov, dist) {
    const f = fov / (dist + this.z);
    return new Point3D(this.x * f + w / 2, this.y * f + h / 2, this.z);
  }
}

const faces = [
  [0, 1, 2, 3],
  [1, 5, 6, 2],
  [5, 4, 7, 6],
  [4, 0, 3, 7],
  [0, 4, 5, 1],
  [3, 2, 6, 7]
];

const colors = [
  [255, 0, 0],
  [0, 255, 0],
  [0, 0, 255],
  [255, 255, 0],
  [0, 255, 255],
  [255, 0, 255]
];

const rgb = ([r, g, b]) => `rgb(${r},${g},${b})`;

const createVertices = () => [
  new Point3D(-1, 1, -1),
  new Point3D(1, 1, -1),
  new Point3D(1, -1, -1),
  new Point3D(-1, -1, -1),
  new Point3D(-1, 1, 1),
  new Point3D(1, 1, 1),
  new Point3D(1, -1, 1),
  new Point3D(-1, -1, 1)
];

const main = () => {
  const canvas = document.getElementById('cube');
  const ctx = canvas.getContext('2d');

  const vertices = createVertices();
  let angle = 0;

  const loop = () => {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const projected = vertices.map(v =>
      v
        .rotateX(angle)
        .rotateY(angle)
        .project(canvas.width, canvas.height, 200, 4)
    );

    const depth = faces
      .map((f, i) => ({
        i,
        z:
          (projected[f[0]].z +
            projected[f[1]].z +
            projected[f[2]].z +
            projected[f[3]].z) /
          4
      }))
      .sort((a, b) => b.z - a.z);

    for (const { i } of depth) {
      const f = faces[i];

      ctx.fillStyle = rgb(colors[i]);
      ctx.beginPath();
      ctx.moveTo(projected[f[0]].x, projected[f[0]].y);

      for (let j = 1; j < f.length; j++) {
        ctx.lineTo(projected[f[j]].x, projected[f[j]].y);
      }

      ctx.closePath();
      ctx.fill();
    }

    angle += 2;
    requestAnimationFrame(loop);
  };

  loop();
};

document.addEventListener('DOMContentLoaded', main);
