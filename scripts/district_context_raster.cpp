// Offline orthographic samples of the published centimetre meshes. All interpolation
// is done at fixed world positions, so triangle visitation order only breaks height ties.
#include <algorithm>
#include <cmath>
#include <cstdint>

extern "C" void sample_district(const uint16_t *xyz, const void *colour, bool words,
                                const uint32_t *indices, int count, double west, double north,
                                double base, int side, float *heights, uint8_t *rgba) {
  const double scale = side / 51200.0;
  for (int i = 0; i < count; i += 3) {
    const uint32_t a = indices[i] * 3, b = indices[i+1] * 3, c = indices[i+2] * 3;
    const double ax = (west + xyz[a]) * scale, az = (north + xyz[a+2]) * scale;
    const double bx = (west + xyz[b]) * scale, bz = (north + xyz[b+2]) * scale;
    const double cx = (west + xyz[c]) * scale, cz = (north + xyz[c+2]) * scale;
    const double det = (bx-ax)*(cz-az) - (bz-az)*(cx-ax);
    if (!det) continue;
    const int x0 = std::max(0, int(std::ceil(std::min({ax,bx,cx})-.5)));
    const int z0 = std::max(0, int(std::ceil(std::min({az,bz,cz})-.5)));
    const int x1 = std::min(side-1, int(std::floor(std::max({ax,bx,cx})-.5)));
    const int z1 = std::min(side-1, int(std::floor(std::max({az,bz,cz})-.5)));
    for (int z=z0; z<=z1; ++z) for (int x=x0; x<=x1; ++x) {
      const double u=((x+.5-ax)*(cz-az)-(z+.5-az)*(cx-ax))/det;
      const double v=((bx-ax)*(z+.5-az)-(bz-az)*(x+.5-ax))/det;
      if (u < 0 || v < 0 || u+v > 1) continue;
      const int pixel=z*side+x;
      const float y=float(base + xyz[a+1] + u*(xyz[b+1]-xyz[a+1]) + v*(xyz[c+1]-xyz[a+1]));
      if (y < heights[pixel]) continue;
      heights[pixel]=y;
      for (int k=0;k<3;++k) {
        double ca, cb, cc;
        if(words) { const auto p=static_cast<const uint16_t*>(colour); ca=p[a+k]/257.; cb=p[b+k]/257.; cc=p[c+k]/257.; }
        else { const auto p=static_cast<const uint8_t*>(colour); ca=p[a+k]; cb=p[b+k]; cc=p[c+k]; }
        rgba[pixel*4+k]=uint8_t(std::lround(ca+u*(cb-ca)+v*(cc-ca)));
      }
      rgba[pixel*4+3]=255;
    }
  }
}
